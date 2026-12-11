#!/usr/bin/env bash
set -euo pipefail
: "${CANDIDATE_DIR:?Set absolute CANDIDATE_DIR}"
[[ "$CANDIDATE_DIR" = /* && -d "$CANDIDATE_DIR/site" ]] || exit 1
[[ "$(cat "$CANDIDATE_DIR/COMMIT")" =~ ^[a-f0-9]{40}$ ]] || exit 1
python3 - "$CANDIDATE_DIR/seo-report.json" <<'PY'
import json,sys
report=json.load(open(sys.argv[1]))
assert report['pages']==48 and report['errors']==[], 'SEO validation missing or failed'
PY
if find "$CANDIDATE_DIR/site" ! -type d ! -type f -print -quit | grep -q .; then echo 'Unexpected filesystem object' >&2; exit 1; fi
(cd "$CANDIDATE_DIR/site"; find . -type f -print0 | sort -z | xargs -0 sha256sum | cmp - "$CANDIDATE_DIR/FILES-SHA256SUMS")
test -f "$CANDIDATE_DIR/site/index.html"
test -f "$CANDIDATE_DIR/site/admin/index.html"
test -f "$CANDIDATE_DIR/site/sitemap.xml"
echo 'Candidate verified'
