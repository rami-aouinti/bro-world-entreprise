#!/usr/bin/env bash
# CI-only disposable standalone stack; never run on production.
set -euo pipefail
[[ "${GITHUB_ACTIONS:-}" = true && "${CMS_APP_SECRET:-}" = ci-only-secret && "${CMS_DATABASE_URL:-}" = mysql://enterprise:ci-pass@database:3306/enterprise?serverVersion=8.4 ]] || exit 1
dc=(docker compose -f compose.production.yaml)
token="$("${dc[@]}" exec -T cms php bin/console cms:admin:issue-token ci-publication admin --no-ansi)"
echo "::add-mask::$token"
origin=http://127.0.0.1:8195
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
api(){ curl -fsS -H "Authorization: Bearer $token" -H 'Content-Type: application/json' "$@"; }
python3 - "$tmp" <<'PY'
import json,sys,struct,zlib
from pathlib import Path
p=Path(sys.argv[1])
a={'title':'CI publication fixture','intro':'Synthetic article for automated checks only.','sections':[['A','Body A'],['B','Body B'],['C','Body C']]}
(p/'create.json').write_text(json.dumps({'slug':'ci-publication-fixture','category':'delivery','translations':{l:a for l in ['en','de','fr']}}))
(p/'publish.json').write_text(json.dumps({'settings':a,'publish':True,'revision':1}))
def chunk(t,d):return struct.pack('>I',len(d))+t+d+struct.pack('>I',zlib.crc32(t+d)&0xffffffff)
(p/'fixture.png').write_bytes(b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',2,2,8,2,0,0,0))+chunk(b'IDAT',zlib.compress((b'\x00'+b'\x20\x80\xc0'*2)*2))+chunk(b'IEND',b''))
PY
api -X POST --data-binary @"$tmp/create.json" "$origin/api/admin/blog"
api -X PUT --data-binary @"$tmp/publish.json" "$origin/api/admin/blog/en/ci-publication-fixture"
"${dc[@]}" exec -T cms php bin/console cms:blog:export --no-ansi | python3 -c 'import json,sys; assert not any(x["slug"]=="ci-publication-fixture" for x in json.load(sys.stdin)["items"])'
for l in de fr; do api -X PUT --data-binary @"$tmp/publish.json" "$origin/api/admin/blog/$l/ci-publication-fixture"; done
curl -fsS -H "Authorization: Bearer $token" -F "file=@$tmp/fixture.png" -F 'folder=showcase/commerce' -F 'alt=CI synthetic image' "$origin/api/admin/media" > "$tmp/media.json"
python3 - "$tmp" <<'PY'
import json,sys
from pathlib import Path
p=Path(sys.argv[1]);m=json.loads((p/'media.json').read_text());t={l:'CI synthetic image' for l in ['en','de','fr']}
(p/'showcase.json').write_text(json.dumps({'revision':0,'settings':[{'mediaId':m['id'],'title':t,'alt':t,'description':t}]}))
PY
api -X PUT --data-binary @"$tmp/showcase.json" "$origin/api/admin/showcase/commerce"
"${dc[@]}" exec -T cms php bin/console cms:showcase:export --no-ansi | python3 -c 'import json,sys,hashlib,base64; a=json.load(sys.stdin)["items"]; assert len(a)==1 and a[0]["product"]=="commerce" and hashlib.sha256(base64.b64decode(a[0]["data"])).hexdigest()==a[0]["sha256"]'
export CMS_ENV_FILE=/tmp/bw-ci.env SNAPSHOT_DIR=/tmp/bw-fixture-snapshots CANDIDATE_DIR=/tmp/bw-fixture-candidate
bash deploy/export-published.sh
bash deploy/build-release.sh
bash deploy/verify-candidate.sh
python3 - "$CANDIDATE_DIR" <<'PY'
import json,sys
from pathlib import Path
p=Path(sys.argv[1]);assert json.loads((p/'seo-report.json').read_text())['pages']==51
assert len(json.loads((p/'quality-report.json').read_text())['pages'])==57
for prefix in ('','de/','fr/'):
    assert (p/'site'/prefix/'resources/ci-publication-fixture/index.html').is_file()
    html=(p/'site'/prefix/'solutions/commerce/index.html').read_text()
    assert 'CI synthetic image' in html and '/showcase/' in html
assert len(list((p/'site/showcase').glob('*.png')))==1
PY
echo 'Synthetic article and showcase release validated'
