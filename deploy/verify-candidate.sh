#!/usr/bin/env bash
set -euo pipefail
: "${CANDIDATE_DIR:?Set absolute CANDIDATE_DIR}"
[[ "$CANDIDATE_DIR" = /* && -d "$CANDIDATE_DIR/site" ]] || exit 1
[[ "$(cat "$CANDIDATE_DIR/COMMIT")" =~ ^[a-f0-9]{40}$ ]] || exit 1
python3 - "$CANDIDATE_DIR/SNAPSHOT-SHA256SUMS" <<'PY'
import re,sys
rows=open(sys.argv[1]).read().splitlines()
names=['content','appearance','brand','pages','navigation','blog','documentation','showcase']
assert len(rows)==len(names)
for row,name in zip(rows,names):
    assert re.fullmatch(r'[a-f0-9]{64}  '+name+r'\.json',row), 'Invalid snapshot manifest'
PY
python3 - "$CANDIDATE_DIR/seo-report.json" "$CANDIDATE_DIR/quality-report.json" <<'PY'
import json,sys
report=json.load(open(sys.argv[1]))
assert 48<=report['pages']<=129 and report['pages']%3==0 and report['errors']==[], 'SEO validation missing or failed'
quality=json.load(open(sys.argv[2]))
assert quality['errors']==[] and len(quality['pages'])==report['pages']+6, 'Frontend quality validation missing or failed'
expected={row['path'] for row in report.get('checks',[])} | {prefix+'/'+kind+'/' for prefix in ('','/de','/fr') for kind in ('impressum','privacy')}
assert len(expected)==report['pages']+6 and {row['path'] for row in quality['pages']}==expected, 'Quality coverage mismatch'
PY
if find "$CANDIDATE_DIR/site" ! -type d ! -type f -print -quit | grep -q .; then echo 'Unexpected filesystem object' >&2; exit 1; fi
(cd "$CANDIDATE_DIR/site"; find . -type f -print0 | sort -z | xargs -0 sha256sum | cmp - "$CANDIDATE_DIR/FILES-SHA256SUMS")
test -f "$CANDIDATE_DIR/site/index.html"
test -f "$CANDIDATE_DIR/site/admin/index.html"
test -f "$CANDIDATE_DIR/site/sitemap.xml"
echo 'Candidate verified'
