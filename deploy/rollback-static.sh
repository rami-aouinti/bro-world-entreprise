#!/usr/bin/env bash
set -euo pipefail
: "${RELEASE_ROOT:?Set dedicated release root}"
[[ "$RELEASE_ROOT" = /* && "$RELEASE_ROOT" != / ]] || exit 1
exec 9>"$RELEASE_ROOT/.release.lock"
flock -x 9
target="$(cat "$RELEASE_ROOT/previous")"
[[ "$target" =~ ^releases/[a-zA-Z0-9._-]+$ && "$target" != releases/. && "$target" != releases/.. && -f "$RELEASE_ROOT/$target/index.html" && -L "$RELEASE_ROOT/current" ]] || { echo 'No valid prior release' >&2; exit 1; }
tmp="$RELEASE_ROOT/.rollback-$$"
ln -s "$target" "$tmp"
trap 'rm -f -- "$tmp"' EXIT
mv -Tf "$tmp" "$RELEASE_ROOT/current"
echo "Rolled back static site to $target"
