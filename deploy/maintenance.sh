#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${CMS_ENV_FILE:?Set absolute CMS_ENV_FILE}"
dc=(docker compose --env-file "$CMS_ENV_FILE" -f compose.production.yaml)
case "${1:-}" in
 notifications) command=cms:notifications:process ;;
 purge) command=cms:leads:purge ;;
 *) echo 'Usage: maintenance.sh notifications|purge' >&2; exit 2 ;;
esac
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
status=success
rc=0
"${dc[@]}" exec -T cms php bin/console "$command" --no-interaction || { rc=$?; status=failure; }
"${dc[@]}" exec -T cms php bin/console cms:operations:record "$1" "$status" "$stamp" || echo 'Maintenance receipt recording failed' >&2
exit "$rc"
