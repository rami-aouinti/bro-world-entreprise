#!/usr/bin/env bash
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
: "${CMS_ENV_FILE:?Set absolute CMS_ENV_FILE}"
: "${BACKUP_DIR:?Set absolute private BACKUP_DIR}"
[[ "$BACKUP_DIR" = /* && "$CMS_ENV_FILE" = /* ]] || { echo 'Absolute paths required' >&2; exit 1; }
mkdir -p "$BACKUP_DIR"
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
stage="$(mktemp -d "$BACKUP_DIR/.backup-$stamp.XXXXXX")"
trap 'rm -rf -- "$stage"' EXIT
dc=(docker compose --env-file "$CMS_ENV_FILE" -f compose.production.yaml)
# Run during a maintenance window with writes stopped for consistent DB/media backup.
"${dc[@]}" exec -T database sh -c 'MYSQL_PWD="$MYSQL_PASSWORD" mysqldump --single-transaction --no-tablespaces -u "$MYSQL_USER" "$MYSQL_DATABASE"' | gzip > "$stage/database.sql.gz"
"${dc[@]}" exec -T cms tar -C /app/var/media -czf - . > "$stage/media.tar.gz"
gzip -t "$stage/database.sql.gz"
tar -tzf "$stage/media.tar.gz" >/dev/null
(cd "$stage"; sha256sum database.sql.gz media.tar.gz > SHA256SUMS)
mv -T "$stage" "$BACKUP_DIR/$stamp"
trap - EXIT
if ! "${dc[@]}" exec -T cms php bin/console cms:operations:record backup success "$stamp"; then echo 'Backup exists; receipt recording failed' >&2; fi
printf 'Backup saved: %s\n' "$BACKUP_DIR/$stamp"
