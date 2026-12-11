#!/usr/bin/env bash
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
: "${CMS_ENV_FILE:?Set absolute CMS_ENV_FILE}"
: "${SNAPSHOT_DIR:?Set a new absolute private SNAPSHOT_DIR}"
[[ "$CMS_ENV_FILE" = /* && "$SNAPSHOT_DIR" = /* && ! -e "$SNAPSHOT_DIR" ]] || { echo 'Absolute paths and a new snapshot directory required' >&2; exit 1; }
parent_dir="$(dirname "$SNAPSHOT_DIR")"
[[ -d "$parent_dir" ]] || exit 1
stage="$(mktemp -d "$parent_dir/.snapshot.XXXXXX")"
trap 'rm -rf -- "$stage"' EXIT
compose="${CMS_COMPOSE_FILE:-compose.production.yaml}"
case "$compose" in compose.production.yaml|compose.compact.yaml) ;; *) exit 2 ;; esac
dc=(docker compose --env-file "$CMS_ENV_FILE" -f "$compose")
# Freeze CMS publication while exporting all eight components; separate CLI invocations do not share a transaction.
for kind in content appearance brand pages navigation blog documentation showcase; do
  "${dc[@]}" exec -T cms php bin/console "cms:$kind:export" --no-ansi > "$stage/$kind.json"
done
(cd "$stage"; sha256sum content.json appearance.json brand.json pages.json navigation.json blog.json documentation.json showcase.json > SHA256SUMS)
mv -T "$stage" "$SNAPSHOT_DIR"
trap - EXIT
echo "Published snapshots exported to $SNAPSHOT_DIR"
