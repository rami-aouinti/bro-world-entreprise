#!/usr/bin/env bash
# Plesk frontend-only release. No CMS/container/schema changes.
set -Eeuo pipefail
umask 077
cd "$(dirname "$0")/.."
: "${CONFIRM_FRONTEND_DEPLOY:?Exact approved main SHA required}"
: "${CANDIDATE_DIR:?Absolute validated candidate required}"
export CMS_ENV_FILE=/etc/bro-world-enterprise/compact.env
export CMS_COMPOSE_FILE=compose.compact.yaml
export BACKUP_DIR=/root/enterprise-backups/data
DOCROOT=/var/www/vhosts/bro-world.de/httpdocs
[[ "$EUID" = 0 && "$CANDIDATE_DIR" = /* && -d "$DOCROOT" && ! -L "$DOCROOT" ]]
[[ -z "$(git status --porcelain)" ]]
sha="$(git rev-parse HEAD)"
[[ "$sha" = "$CONFIRM_FRONTEND_DEPLOY" && "$sha" = "$(cat "$CANDIDATE_DIR/COMMIT")" ]]
git fetch origin main
[[ "$(git rev-parse origin/main)" = "$sha" ]]
gh run list --commit "$sha" --limit 30 --json workflowName,status,conclusion | python3 -c 'import json,sys;r=json.load(sys.stdin);assert all(any(x["workflowName"]==n and x["status"]=="completed" and x["conclusion"]=="success" for x in r) for n in ("Website CI","CMS CI","Compact Production CI","Production Smoke CI"))'
bash deploy/verify-candidate.sh
[[ -d "$BACKUP_DIR" && ! -L "$BACKUP_DIR" ]]
exec 8>"$BACKUP_DIR/.deployment.lock"
flock -n 8
exec 9>"$BACKUP_DIR/.maintenance.lock"
flock -w 60 9
work="$(mktemp -d /opt/projects/enterprise-frontend-check.XXXXXX)"
backup=""
changed=0
finish(){
 rc=$?
 trap - EXIT
 if ((rc!=0 && changed==1)); then
   echo "Frontend activation failed. Saved previous frontend: $backup/httpdocs. Manual recovery required." >&2
 fi
 rm -rf -- "$work"
 exit "$rc"
}
trap finish EXIT
export SNAPSHOT_DIR="$work/snapshots"
bash deploy/export-published.sh
cmp "$SNAPSHOT_DIR/SHA256SUMS" "$CANDIDATE_DIR/SNAPSHOT-SHA256SUMS"
bash deploy/accept-production.sh
backup="$(mktemp -d /root/enterprise-backups/frontend-v4-$(date -u +%Y%m%dT%H%M%SZ).XXXXXX)"
cp -a "$DOCROOT" "$backup/httpdocs"
changed=1
rsync -a --chown=broworld:psacln --chmod=D755,F644 --exclude='/.well-known/' "$CANDIDATE_DIR/site/" "$DOCROOT/"
(cd "$DOCROOT"; sha256sum --quiet -c "$CANDIDATE_DIR/FILES-SHA256SUMS")
python3 - "$CANDIDATE_DIR/quality-report.json" <<'PY'
import json,sys,urllib.request
pages=json.load(open(sys.argv[1]))['pages']
for page in pages:
    path=page['path']
    assert path.startswith('/') and not path.startswith('//')
    with urllib.request.urlopen('https://bro-world.de'+path,timeout=20) as r:
        assert r.status==200
        print(path,r.status)
print('Verified',len(pages),'public routes')
PY
for locale in '' de/ fr/; do
 curl -fsS "https://bro-world.de/${locale}" > "$work/home.html"
 curl -fsS "https://bro-world.de/${locale}resources/" > "$work/resources.html"
 curl -fsS "https://bro-world.de/${locale}technology/" > "$work/technology.html"
 curl -fsS "https://bro-world.de/${locale}solutions/commerce/" > "$work/commerce.html"
 for marker in premium-home-hero home-product-directory premium-header premium-footer; do grep -q "$marker" "$work/home.html"; done
 for marker in resource-magazine resource-section-nav changelog-entry; do grep -q "$marker" "$work/resources.html"; done
 grep -q 'architecture-diagram' "$work/technology.html"
 grep -q 'premium-product-hero' "$work/commerce.html"
done
bash deploy/accept-production.sh
docker compose --env-file "$CMS_ENV_FILE" -f "$CMS_COMPOSE_FILE" exec -T cms php bin/console cms:operations:record static_release success "$sha"
printf '%s\n' "$sha" > "$backup/DEPLOYED"
changed=0
echo "DEPLOYMENT SUCCESS: $sha"
echo "Frontend backup: $backup"
free -h
