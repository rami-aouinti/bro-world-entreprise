#!/usr/bin/env bash
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
: "${CMS_ENV_FILE:?Set private environment path}"
: "${BACKUP_DIR:?Set private data backup directory}"
: "${CANDIDATE_DIR:?Set verified production-content candidate}"
: "${CONFIRM_DEPLOY:?Set to the exact approved commit}"
[[ "$EUID" = 0 && "$CMS_ENV_FILE" = /* && "$BACKUP_DIR" = /* ]] || exit 1
[[ "$(git status --porcelain)" = "" ]] || { echo 'Clean checkout required' >&2; exit 1; }
sha="$(git rev-parse HEAD)"
[[ "$CONFIRM_DEPLOY" = "$sha" ]] || exit 1
git fetch origin main
[[ "$(git rev-parse origin/main)" = "$sha" ]] || { echo 'Checkout is not current main' >&2; exit 1; }
runs="$(gh run list --commit "$sha" --limit 30 --json workflowName,conclusion,status,headSha)"
python3 - "$sha" "$runs" <<'PY'
import json,sys
sha=sys.argv[1]
runs=json.loads(sys.argv[2])
for name in ('CMS CI','Website CI','Production Smoke CI','Compact Production CI'):
    matches=[r for r in runs if r['workflowName']==name and r['headSha']==sha]
    assert matches and matches[0]['status']=='completed' and matches[0]['conclusion']=='success',name+' not green'
PY
bash deploy/verify-candidate.sh
[[ "$(cat "$CANDIDATE_DIR/COMMIT")" = "$sha" ]] || exit 1
docroot=/var/www/vhosts/bro-world.de/httpdocs
[[ -d "$docroot" && ! -L "$docroot" ]] || exit 1
install -d -m 700 "$BACKUP_DIR"
exec 8>"$BACKUP_DIR/.deployment.lock"
flock -n 8
dc=(docker compose --env-file "$CMS_ENV_FILE" -f compose.compact.yaml)
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
rollback="/root/enterprise-backups/release-$stamp"
install -d -m 700 "$rollback"
# Build before interrupting services. Retain the exact previous image.
old="$(docker inspect bro-world-enterprise-cms-1 --format '{{.Image}}')"
docker tag "$old" "bro-world-enterprise-cms:rollback-$stamp"
printf '%s\n' "$old" > "$rollback/OLD_IMAGE"
cp -a "$docroot" "$rollback/httpdocs"
"${dc[@]}" build cms
# Backup takes its own maintenance lock. Operator must freeze CMS writes throughout.
bash deploy/backup-compact.sh
exec 9>"$BACKUP_DIR/.maintenance.lock"
flock -w 60 9
# Verify candidate content matches the current approved production snapshots.
tmp="$(mktemp -d "$rollback/.check.XXXXXX")"
trap 'rm -rf -- "$tmp"' EXIT
CMS_COMPOSE_FILE=compose.compact.yaml SNAPSHOT_DIR="$tmp/snapshot" bash deploy/export-published.sh
cmp "$tmp/snapshot/SHA256SUMS" "$CANDIDATE_DIR/SNAPSHOT-SHA256SUMS"
rm -rf -- "$tmp"
trap - EXIT
echo "Recovery directory: $rollback"
echo "Previous CMS image: bro-world-enterprise-cms:rollback-$stamp"
# Do not auto-revert a database migration. On failure keep API ingress stopped.
failed(){
 rc=$?
 trap - EXIT
 if ((rc!=0)); then
   "${dc[@]}" stop gateway || true
   echo "Deployment failed. API ingress stopped; inspect $rollback and database backup. Do not blindly downgrade schema." >&2
 fi
 exit "$rc"
}
trap failed EXIT
"${dc[@]}" stop gateway
"${dc[@]}" up -d --no-deps cms
"${dc[@]}" exec -T cms php bin/console doctrine:migrations:migrate --no-interaction
"${dc[@]}" exec -T cms php bin/console doctrine:schema:validate
# Copy new assets first; keep old hashed assets for existing browser tabs.
rsync -a --chown=broworld:psacln --chmod=D755,F644 --exclude='/.well-known/' "$CANDIDATE_DIR/site/" "$docroot/"
"${dc[@]}" up -d --no-deps gateway
"${dc[@]}" restart gateway
curl --retry 10 --retry-all-errors --retry-delay 2 --max-time 10 -fsS http://127.0.0.1:8195/health/ready
bash deploy/verify-public.sh
"${dc[@]}" exec -T cms php bin/console cms:operations:record static_release success "$sha" || echo 'Release receipt failed' >&2
printf '%s\n' "$sha" > "$rollback/DEPLOYED"
trap - EXIT
echo "Deployment validated: $sha"
