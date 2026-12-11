#!/usr/bin/env bash
set -Eeuo pipefail
umask 077
cd "$(dirname "$0")/.."
: "${CMS_ENV_FILE:?Set private environment path}"
: "${BACKUP_DIR:?Set private backup directory}"
: "${CONFIRM_BACKEND_UPGRADE:?Set exact approved SHA}"
[[ "$EUID" = 0 && "$CMS_ENV_FILE" = /* && "$BACKUP_DIR" = /* ]] || exit 1
[[ -z "$(git status --porcelain)" ]] || exit 1
sha="$(git rev-parse HEAD)"
[[ "$CONFIRM_BACKEND_UPGRADE" = "$sha" ]] || exit 1
git fetch origin main
[[ "$(git rev-parse origin/main)" = "$sha" ]] || exit 1
gh run list --commit "$sha" --limit 30 --json workflowName,status,conclusion | python3 -c 'import json,sys; r=json.load(sys.stdin); assert all(any(x["workflowName"]==n and x["status"]=="completed" and x["conclusion"]=="success" for x in r) for n in ("Website CI","CMS CI","Compact Production CI","Production Smoke CI"))'
install -d -m 700 "$BACKUP_DIR"
exec 8>"$BACKUP_DIR/.deployment.lock"
flock -n 8
dc=(docker compose --env-file "$CMS_ENV_FILE" -f compose.compact.yaml)
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
rollback="/root/enterprise-backups/backend-$stamp"
install -d -m 700 "$rollback"
old="$(docker inspect bro-world-enterprise-cms-1 --format '{{.Image}}')"
docker tag "$old" "bro-world-enterprise-cms:rollback-$stamp"
printf '%s\n' "$old" > "$rollback/OLD_IMAGE"
"${dc[@]}" build cms
bash deploy/backup-compact.sh
exec 9>"$BACKUP_DIR/.maintenance.lock"
flock -w 60 9
failed(){ rc=$?; trap - EXIT; if ((rc!=0)); then "${dc[@]}" stop gateway || true; echo "Backend upgrade failed; gateway stopped. Recovery: $rollback. Do not downgrade migrations blindly." >&2; fi; exit "$rc"; }
trap failed EXIT
"${dc[@]}" stop gateway
"${dc[@]}" up -d --no-deps cms
"${dc[@]}" exec -T cms php bin/console doctrine:migrations:migrate --no-interaction
"${dc[@]}" exec -T cms php bin/console doctrine:schema:validate
for kind in content appearance brand pages navigation blog documentation showcase; do
 "${dc[@]}" exec -T cms php bin/console "cms:$kind:export" --no-ansi | python3 -c 'import json,sys; assert isinstance(json.load(sys.stdin),dict)'
done
"${dc[@]}" up -d --no-deps gateway
"${dc[@]}" restart gateway
curl --retry 10 --retry-all-errors --retry-delay 2 --max-time 10 -fsS http://127.0.0.1:8195/health/ready
bash deploy/accept-production.sh
printf '%s\n' "$sha" > "$rollback/UPGRADED"
trap - EXIT
echo "Backend upgraded: $sha; frontend unchanged; recovery: $rollback"
