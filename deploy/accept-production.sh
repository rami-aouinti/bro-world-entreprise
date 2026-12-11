#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
bash deploy/verify-public.sh
origin=https://bro-world.de
tmp="$(mktemp -d)"
trap 'rm -rf -- "$tmp"' EXIT
curl -fsS --max-time 20 "$origin/api/v1/oidc/config" | python3 -c 'import json,sys; d=json.load(sys.stdin); assert d["enabled"] is True and d["issuer"]=="https://auth.bro-world.de/realms/bro-world-enterprise" and d["clientId"]=="enterprise-cms"'
curl -fsS --max-time 20 https://auth.bro-world.de/realms/bro-world-enterprise/.well-known/openid-configuration | python3 -c 'import json,sys; d=json.load(sys.stdin); assert d["issuer"]=="https://auth.bro-world.de/realms/bro-world-enterprise"; assert all(d.get(k,"").startswith(d["issuer"]+"/") for k in ("authorization_endpoint","token_endpoint","introspection_endpoint","end_session_endpoint"))'
for locale in en de fr; do
 curl -fsS --max-time 20 "$origin/api/v1/$locale/solutions" | python3 -c 'import json,sys; assert len(json.load(sys.stdin)["items"])==6'
done
for route in identity/me identity/sessions publications operations notifications media blog documentation showcase business-integrations; do
 code="$(curl -sS --max-time 20 -o /dev/null -w '%{http_code}' "$origin/api/admin/$route")"
 [[ "$code" = 401 ]] || { echo "Unexpected unauthenticated status: $route $code" >&2; exit 1; }
done
curl -fsS --max-time 20 "$origin/api/v1/oidc/session" | python3 -c 'import json,sys; assert json.load(sys.stdin)["connected"] is False'
for route in /metrics /internal/metrics /api/internal/metrics; do
 code="$(curl -sS --max-time 20 -o "$tmp/body" -w '%{http_code}' "$origin$route")"
 if grep -q '^bro_world_enterprise_' "$tmp/body"; then echo 'Metrics exposed publicly' >&2; exit 1; fi
 [[ "$code" = 403 || "$code" = 404 ]] || { echo "Unexpected private route status: $route $code" >&2; exit 1; }
done
for domain in shop.bro-world.de bro-world.tech cv.bro-world.tech; do
 code="$(curl -sS -L --max-time 30 -o /dev/null -w '%{http_code}' "https://$domain/")"
 [[ "$code" = 200 ]] || { echo "$domain HTTP $code" >&2; exit 1; }
 echo "$domain HTTP $code"
done
test "$(curl -sS --max-time 20 -o /dev/null -w '%{http_code}' -H 'Content-Type: application/json' -d '{}' "$origin/api/v1/contact")" = 503
 echo 'Public acceptance checks passed. Authenticated browser, backup, monitoring and recovery checks remain manual.'
