#!/usr/bin/env bash
set -euo pipefail
umask 077
cd "$(dirname "$0")/.."
: "${CMS_ENV_FILE:?Set private environment path}"
: "${BACKUP_DIR:?Set private backup directory}"
[[ "$CMS_ENV_FILE" = /* && "$BACKUP_DIR" = /* && "$BACKUP_DIR" != / ]] || exit 1
[[ -f "$CMS_ENV_FILE" && ! -L "$CMS_ENV_FILE" ]] || exit 1
install -d -m 700 "$BACKUP_DIR"
[[ ! -L "$BACKUP_DIR" ]] || exit 1
exec 9>"$BACKUP_DIR/.maintenance.lock"
flock -w 60 9
dc=(docker compose --env-file "$CMS_ENV_FILE" -f compose.compact.yaml)
stamp="$(date -u +%Y%m%dT%H%M%SZ)"
stage="$(mktemp -d "$BACKUP_DIR/.backup-$stamp.XXXXXX")"
gateway_stopped=0
cleanup(){
 rc=$?
 trap - EXIT
 if (( gateway_stopped )); then "${dc[@]}" start gateway || rc=1; fi
 rm -rf -- "$stage"
 if (( rc != 0 )); then "${dc[@]}" exec -T cms php bin/console cms:operations:record backup failure "$stamp" >/dev/null 2>&1 || true; fi
 exit "$rc"
}
trap cleanup EXIT
# The gateway is the only supported HTTP ingress. Coordinate any external CLI writers.
# Stop gateway first, then wait for the single PHP-FPM child to become idle.
"${dc[@]}" exec -T cms php bin/console doctrine:query:sql 'SELECT 1' >/dev/null
test -n "$("${dc[@]}" ps --status running -q gateway)"
gateway_stopped=1
"${dc[@]}" stop -t 70 gateway
# Stop CMS to drain PHP requests; use its named volume read-only for media.
# Database dump uses a temporary client on the same shared network, not root.
# Read DSN from the existing CMS container without printing credentials.
"${dc[@]}" exec -T cms php -r '
$u=parse_url(getenv("DATABASE_URL"));
if(!$u || !in_array($u["host"]??"",["bro-world-platform-mysql-shared-1","shared-mysql"],true))exit(1);
$db=ltrim($u["path"]??"","/");
if(!in_array($db,["bro_world_enterprise","enterprise"],true))exit(1);
foreach(["host"=>$u["host"],"user"=>rawurldecode($u["user"]??""),"password"=>rawurldecode($u["pass"]??"")] as $k=>$v){
 if(!preg_match("/^[A-Za-z0-9._-]+$/D",$v))exit(1);
 echo "$k=$v\n";
}
echo "database=$db\n";
' > "$stage/client.values"
db="$(sed -n 's/^database=//p' "$stage/client.values")"
{ printf '[client]\n'; grep -v '^database=' "$stage/client.values"; } > "$stage/client.cnf"
rm "$stage/client.values"
# Do not assume gateway stop alone drained an in-flight PHP request.
# FPM is stopped explicitly; restart it in all exit paths.
cms_stopped=1
cleanup(){
 rc=$?
 trap - EXIT
 if (( cms_stopped )); then "${dc[@]}" start cms || rc=1; fi
 if (( gateway_stopped )); then "${dc[@]}" start gateway || rc=1; fi
 rm -rf -- "$stage"
 if (( rc != 0 )); then "${dc[@]}" exec -T cms php bin/console cms:operations:record backup failure "$stamp" >/dev/null 2>&1 || true; fi
 exit "$rc"
}
"${dc[@]}" stop -t 70 cms
docker run --rm --network bro-world-platform_default --memory 128m --cpus .5  --mount "type=bind,src=$stage/client.cnf,dst=/run/client.cnf,readonly"  mysql:8.0.33 mysqldump --defaults-extra-file=/run/client.cnf --single-transaction --no-tablespaces --set-gtid-purged=OFF --column-statistics=0 "$db" | gzip > "$stage/database.sql.gz"
rm "$stage/client.cnf"
docker run --rm --network none --memory 64m --cpus .5 --user 0  --mount type=volume,src=bro-world-enterprise_media,dst=/media,readonly  --entrypoint tar bro-world-enterprise-cms -C /media -czf - . > "$stage/media.tar.gz"
gzip -t "$stage/database.sql.gz"
tar -tzf "$stage/media.tar.gz" >/dev/null
(cd "$stage"; sha256sum database.sql.gz media.tar.gz > SHA256SUMS)
mv -T "$stage" "$BACKUP_DIR/$stamp"
"${dc[@]}" start cms
cms_stopped=0
"${dc[@]}" start gateway
gateway_stopped=0
curl --retry 10 --retry-all-errors --retry-delay 2 --max-time 10 -fsS http://127.0.0.1:8195/health/ready >/dev/null
"${dc[@]}" exec -T cms php bin/console cms:operations:record backup success "$stamp" || echo 'Backup exists; receipt failed' >&2
# Keep at least the newest successful backup. Only remove verified timestamp directories older than 14 days.
while IFS= read -r -d '' old; do
 name="$(basename "$old")"
 [[ "$name" =~ ^[0-9]{8}T[0-9]{6}Z$ && "$name" != "$stamp" ]] || continue
 [[ -f "$old/SHA256SUMS" && -f "$old/database.sql.gz" && -f "$old/media.tar.gz" ]] || continue
 rm -rf -- "$old"
done < <(find "$BACKUP_DIR" -mindepth 1 -maxdepth 1 -type d -mtime +14 -print0)
echo "Compact backup saved: $stamp"
