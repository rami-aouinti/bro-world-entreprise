#!/usr/bin/env bash
set -euo pipefail
origin=https://bro-world.de
tmp="$(mktemp -d)"
trap 'rm -rf -- "$tmp"' EXIT
for path in / /de/ /fr/ /solutions/ /contact/ /admin/ /sitemap.xml /robots.txt; do
 code="$(curl --max-time 20 -sS -o "$tmp/body" -w '%{http_code}' "$origin$path")"
 [[ "$code" = 200 ]] || { echo "$path HTTP $code" >&2; exit 1; }
 echo "$path HTTP $code"
 if [[ "$path" = / ]]; then grep -qi 'Bro World' "$tmp/body"; fi
done
curl --max-time 20 -fsS "$origin/health/ready" | python3 -c 'import json,sys; assert json.load(sys.stdin)["status"]=="up"'
curl --max-time 20 -fsS "$origin/api/v1/en/solutions" | python3 -c 'import json,sys; assert isinstance(json.load(sys.stdin)["items"],list)'
code="$(curl --max-time 20 -sS -o /dev/null -w '%{http_code}' "$origin/api/admin/solutions")"
[[ "$code" = 401 ]] || { echo "Unauthenticated admin HTTP $code" >&2; exit 1; }
echo 'Public smoke checks passed.'
