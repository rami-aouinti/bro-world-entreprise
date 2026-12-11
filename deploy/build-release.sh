#!/usr/bin/env bash
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
: "${SNAPSHOT_DIR:?Set absolute verified SNAPSHOT_DIR}"
: "${CANDIDATE_DIR:?Set new absolute private CANDIDATE_DIR}"
[[ "$SNAPSHOT_DIR" = /* && "$CANDIDATE_DIR" = /* && ! -e "$CANDIDATE_DIR" ]] || exit 1
[[ "$(git status --porcelain --untracked-files=normal)" = "" ]] || { echo 'Clean committed checkout required' >&2; exit 1; }
sha="$(git rev-parse HEAD)"
root="$(dirname "$CANDIDATE_DIR")"
[[ -d "$root" ]] || exit 1
stage="$(mktemp -d "$root/.candidate.XXXXXX")"
trap 'rm -rf -- "$stage"' EXIT
mkdir "$stage/source" "$stage/snapshots"
for kind in content appearance brand pages navigation blog documentation showcase; do
 cp "$SNAPSHOT_DIR/$kind.json" "$stage/snapshots/$kind.json"
done
cp "$SNAPSHOT_DIR/SHA256SUMS" "$stage/snapshots/SHA256SUMS"
# Verify fixed names only; do not allow arbitrary paths in checksum manifests.
(cd "$stage/snapshots"; sha256sum content.json appearance.json brand.json pages.json navigation.json blog.json documentation.json showcase.json > actual; cmp actual SHA256SUMS; rm actual)
git archive "$sha" | tar -x -C "$stage/source"
(
 cd "$stage/source"
 npm install --no-audit --no-fund
 npm run cms:prepare -- "$stage/snapshots/content.json"
 for kind in appearance brand pages navigation; do npm run "cms:$kind" -- "$stage/snapshots/$kind.json"; done
 node scripts/prepare-blog.mjs "$stage/snapshots/blog.json"
 node scripts/prepare-documentation.mjs "$stage/snapshots/documentation.json"
 npm run test:documentation
 npm run test:blog
 npm run test:publishing
 npm run test:appearance
 npm run test:brand
 npm run test:pages
 npm run test:navigation
 node scripts/prepare-showcase.mjs "$stage/snapshots/showcase.json"
 npm run test:showcase
 npm run typecheck
 npm run build
 node scripts/check-seo.mjs > "$stage/seo-report.json"
 node scripts/check-quality.mjs "$stage/seo-report.json" > "$stage/quality-report.json"
 cp -a out "$stage/site"
)
printf '%s\n' "$sha" > "$stage/COMMIT"
cp "$stage/snapshots/SHA256SUMS" "$stage/SNAPSHOT-SHA256SUMS"
rm -rf -- "$stage/source" "$stage/snapshots"
(cd "$stage/site"; find . -type f -print0 | sort -z | xargs -0 sha256sum > "$stage/FILES-SHA256SUMS")
mv -T "$stage" "$CANDIDATE_DIR"
trap - EXIT
echo "Validated candidate: $CANDIDATE_DIR"
