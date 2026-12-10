#!/usr/bin/env bash
set -euo pipefail
umask 077
: "${RESTORE_BACKUP:?Set absolute trusted backup directory}"
: "${CONFIRM_REHEARSAL:?Set to isolated}"
[[ "$CONFIRM_REHEARSAL" = isolated && "$RESTORE_BACKUP" = /* && -d "$RESTORE_BACKUP" ]] || exit 2
for f in database.sql.gz media.tar.gz SHA256SUMS; do
 [[ -f "$RESTORE_BACKUP/$f" && ! -L "$RESTORE_BACKUP/$f" ]] || exit 1
done
# Only fixed file names; never trust paths supplied by a checksum manifest.
(cd "$RESTORE_BACKUP"; sha256sum database.sql.gz media.tar.gz | cmp - SHA256SUMS)
gzip -t "$RESTORE_BACKUP/database.sql.gz"
# Reject links, devices and traversal before extracting anything.
python3 - "$RESTORE_BACKUP/media.tar.gz" <<'PY'
import sys,tarfile,pathlib
with tarfile.open(sys.argv[1],"r:gz") as t:
 for m in t:
  p=pathlib.PurePosixPath(m.name)
  if p.is_absolute() or ".." in p.parts or not (m.isfile() or m.isdir()):
   raise SystemExit("Unsafe media archive entry")
PY
suffix="$(openssl rand -hex 8)"
name="enterprise-rehearsal-$suffix"
stage="$(mktemp -d)"
created=0
cleanup(){
 rc=$?
 trap - EXIT
 if (( created )); then docker rm -fv "$name" >/dev/null || rc=1; fi
 rm -rf -- "$stage"
 exit "$rc"
}
trap cleanup EXIT
password="$(openssl rand -hex 32)"
printf 'MYSQL_ROOT_PASSWORD=%s\nMYSQL_DATABASE=enterprise_rehearsal\n' "$password" > "$stage/mysql.env"
unset password
docker run -d --name "$name" --network none --memory 640m --cpus .75 \
 --env-file "$stage/mysql.env" mysql:8.0.33 --innodb-buffer-pool-size=128M --performance-schema=OFF >/dev/null
created=1
rm "$stage/mysql.env"
sql(){
 docker exec -i "$name" sh -c 'MYSQL_PWD="$MYSQL_ROOT_PASSWORD" exec mysql -uroot --batch --skip-column-names enterprise_rehearsal "$@"' sh "$@"
}
for i in $(seq 1 90); do
 if sql -e 'SELECT 1' >/dev/null 2>&1; then break; fi
 sleep 2
done
sql -e 'SELECT 1' >/dev/null
# Trusted operator-generated dump only. No production network, mount or credentials.
gzip -dc "$RESTORE_BACKUP/database.sql.gz" | sql
sql -e 'DELETE FROM cms_session; UPDATE cms_admin SET enabled=0;'
# Restore into a fresh private directory, not into any production volume.
mkdir "$stage/media"
python3 - "$RESTORE_BACKUP/media.tar.gz" "$stage/media" <<'PY'
import sys,tarfile
with tarfile.open(sys.argv[1],"r:gz") as t:
 t.extractall(sys.argv[2],filter="data")
PY
# Confirm critical tables are readable and restored credentials disabled.
sql -e 'SELECT COUNT(*) FROM doctrine_migration_versions; SELECT COUNT(*) FROM cms_publication; SELECT COUNT(*) FROM cms_media;' > "$stage/checks"
[[ "$(sql -e 'SELECT COUNT(*) FROM cms_session')" = 0 ]]
[[ "$(sql -e 'SELECT COUNT(*) FROM cms_admin WHERE enabled=1')" = 0 ]]
echo "Restored solution entries: $(sql -e 'SELECT COUNT(*) FROM solution_content')"
echo "Restored published entries: $(sql -e 'SELECT COUNT(*) FROM solution_content WHERE published=1')"
echo "Restored media records: $(sql -e 'SELECT COUNT(*) FROM cms_media')"
echo "Extracted media files: $(find "$stage/media" -type f | wc -l)"
echo 'Isolated restore rehearsal passed; temporary database and media will be removed.'
