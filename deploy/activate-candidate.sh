#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
: "${CANDIDATE_DIR:?Set candidate directory}"
: "${CMS_ENV_FILE:?Set private environment file}"
: "${RELEASE_ROOT:?Set dedicated release root}"
: "${RELEASE_ID:?Set unique release ID}"
bash deploy/verify-candidate.sh
export BUILD_DIR="$CANDIDATE_DIR/site"
bash deploy/activate-static.sh
# Receipt records local symlink activation, not public HTTPS verification.
docker compose --env-file "$CMS_ENV_FILE" -f compose.production.yaml exec -T cms php bin/console cms:operations:record static_release success "$RELEASE_ID" || echo 'Release activated; receipt recording failed' >&2
echo 'Verify public HTTPS and all subdomains before declaring deployment successful.'
