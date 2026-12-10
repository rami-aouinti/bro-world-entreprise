#!/usr/bin/env bash
set -euo pipefail
# Separate, operator-configured release root; never overwrite existing Plesk httpdocs.
: "${RELEASE_ROOT:?Set absolute dedicated RELEASE_ROOT}"
: "${BUILD_DIR:?Set absolute BUILD_DIR containing validated out/}"
: "${RELEASE_ID:?Set unique RELEASE_ID}"
[[ "$RELEASE_ROOT" = /* && "$RELEASE_ROOT" != / && "$BUILD_DIR" = /* && "$RELEASE_ID" =~ ^[a-zA-Z0-9._-]+$ && "$RELEASE_ID" != . && "$RELEASE_ID" != .. ]] || exit 1
[[ -f "$BUILD_DIR/index.html" && -f "$BUILD_DIR/admin/index.html" && -f "$BUILD_DIR/sitemap.xml" ]] || { echo 'Incomplete build' >&2; exit 1; }
mkdir -p "$RELEASE_ROOT/releases"
exec 9>"$RELEASE_ROOT/.release.lock"
flock -x 9
[[ ! -e "$RELEASE_ROOT/releases/$RELEASE_ID" ]] || { echo 'Release exists' >&2; exit 1; }
[[ ! -e "$RELEASE_ROOT/current" || -L "$RELEASE_ROOT/current" ]] || { echo 'current is not a symlink' >&2; exit 1; }
stage="$(mktemp -d "$RELEASE_ROOT/releases/.stage.XXXXXX")"
trap 'rm -rf -- "$stage"' EXIT
cp -a "$BUILD_DIR/." "$stage/"
# Candidate staging is private; only copied public website files become readable.
# Parent release root must be configured by the operator for webserver traversal.
find "$stage" -type d -exec chmod 0755 {} +
find "$stage" -type f -exec chmod 0644 {} +
# Refuse symlinks in release artifact.
if find "$stage" -type l -print -quit | grep -q .; then echo 'Unexpected symlink in build' >&2; exit 1; fi
mv -T "$stage" "$RELEASE_ROOT/releases/$RELEASE_ID"
if [[ -L "$RELEASE_ROOT/current" ]]; then readlink "$RELEASE_ROOT/current" > "$RELEASE_ROOT/previous"; fi
ln -s "releases/$RELEASE_ID" "$RELEASE_ROOT/.current-$RELEASE_ID"
mv -Tf "$RELEASE_ROOT/.current-$RELEASE_ID" "$RELEASE_ROOT/current"
trap - EXIT
echo "Activated $RELEASE_ID (webserver must already point to current)"
