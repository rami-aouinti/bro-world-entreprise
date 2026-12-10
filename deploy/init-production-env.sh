#!/usr/bin/env bash
set -euo pipefail
umask 077
: "${CMS_ENV_FILE:?Set a new absolute private CMS_ENV_FILE}"
[[ "$CMS_ENV_FILE" = /* && ! -e "$CMS_ENV_FILE" && ! -L "$CMS_ENV_FILE" ]] || { echo 'Refusing existing or relative env path' >&2; exit 1; }
[[ -d "$(dirname "$CMS_ENV_FILE")" ]] || exit 1
command -v openssl >/dev/null
app="$(openssl rand -hex 32)"
db="$(openssl rand -hex 32)"
root="$(openssl rand -hex 32)"
(set -o noclobber; printf '%s\n' "CMS_APP_SECRET=$app" "CMS_DB_PASSWORD=$db" "CMS_DB_ROOT_PASSWORD=$root" "CMS_DATABASE_URL=mysql://enterprise:$db@database:3306/enterprise?serverVersion=8.4" "CMS_CONTACT_ENABLED=0" "CMS_MAIL_MODE=sandbox" "CMS_MAILER_DSN=null://null" "CMS_MAIL_FROM=" "CMS_MAIL_ADMIN=" "CMS_OIDC_ISSUER=" "CMS_OIDC_CLIENT_ID=" "CMS_OIDC_INTROSPECTION_SECRET=" > "$CMS_ENV_FILE")
echo 'Private environment created; no credentials printed.'
