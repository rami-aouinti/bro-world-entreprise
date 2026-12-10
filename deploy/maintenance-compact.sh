#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${CMS_ENV_FILE:?Set private environment path}"
: "${BACKUP_DIR:?Set backup directory}"
umask 077
install -d -m 700 "$BACKUP_DIR"
exec 9>"$BACKUP_DIR/.maintenance.lock"
flock -w 60 9
dc=(docker compose --env-file "$CMS_ENV_FILE" -f compose.compact.yaml)
case "${1:-}" in
 sessions) command=cms:sessions:purge ;;
 notifications) command=cms:notifications:process ;;
 purge) command=cms:leads:purge ;;
 *) exit 2 ;;
esac
rc=0
status=success
"${dc[@]}" exec -T cms php bin/console "$command" --no-interaction || { rc=$?; status=failure; }
"${dc[@]}" exec -T cms php bin/console cms:operations:record "$1" "$status" "$(date -u +%Y%m%dT%H%M%SZ)" || true
exit "$rc"
