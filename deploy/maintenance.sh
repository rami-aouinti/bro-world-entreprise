#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${CMS_ENV_FILE:?Set absolute CMS_ENV_FILE}"
dc=(docker compose --env-file "$CMS_ENV_FILE" -f compose.production.yaml)
case "${1:-}" in
 notifications) "${dc[@]}" exec -T cms php bin/console cms:notifications:process --no-interaction ;;
 purge) "${dc[@]}" exec -T cms php bin/console cms:leads:purge --no-interaction ;;
 *) echo 'Usage: maintenance.sh notifications|purge' >&2; exit 2 ;;
esac
