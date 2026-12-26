#!/usr/bin/env bash
# Aylık yedek açma denemesi: yedek -> şifrele -> Drive -> geri indir -> aç -> boş veritabanına yükle -> canlıyla karşılaştır.
# Asıl özel anahtar sunucuda DEĞİL ve gerekmez: deneme dosyası, o an üretilip /dev/shm'de tutulan bir seferlik
# İKİNCİ anahtara da şifrelenir. Canlı veritabanları yalnız okunur. Kullanım: yedek-dene.sh monitor|lisans|kurumsal
set -euo pipefail; umask 077
SET=${1:?set adi}; TF=${TF:-/var/lib/node_exporter/textfile}; UZAK=${UZAK:-gdrive:deneme-$SET}
case $SET in monitor) PUBF=${PUBF:-/opt/monitor/backup/age.pub}; AD=monitor-box;; *) PUBF=${PUBF:-/opt/redwall-backup/age.pub}; AD=$SET;; esac
G=$(mktemp -d /dev/shm/deneme.XXXXXX); T=$(mktemp -d /var/tmp/yedek-deneme.XXXXXX); C=yedek-deneme-$SET; OK=0
yaz() { # basarili mi: 0/1; basarisizsa eski basari zamani korunur
  local s; s=$(sed -n 's/^redwall_yedek_deneme_son_basari_timestamp{.*} //p' "$TF/yedek-deneme.prom" 2>/dev/null || true); [ "$1" = 0 ] || s=$(date +%s)
  mkdir -p "$TF"; local p; p=$(mktemp "$TF/.deneme.XXXXXX")
  printf 'redwall_yedek_deneme_basarili{set="%s"} %s\nredwall_yedek_deneme_son_basari_timestamp{set="%s"} %s\n' "$AD" "$1" "$AD" "${s:-0}" > "$p"; chmod 644 "$p"; mv -f "$p" "$TF/yedek-deneme.prom"; }
bitir() { docker rm -fv "$C" >/dev/null 2>&1 || true; rclone delete "$UZAK" 2>/dev/null || true; rclone rmdir "$UZAK" 2>/dev/null || true
  rm -f "$G"/* "$T"/*; rmdir "$G" "$T"; yaz $OK; [ $OK = 1 ] && echo "Deneme basarili: $SET" || echo "HATA: yedek denemesi basarisiz: $SET"; }
trap bitir EXIT
age-keygen -o "$G/k" 2>/dev/null; TEK=$(age-keygen -y "$G/k")
tur() { # $1 ad; stdin: acik yedek -> $T/$1 (Drive'dan donup acilmis)
  age -r "$(cat "$PUBF")" -r "$TEK" -o "$T/$1.age"; rclone copyto "$T/$1.age" "$UZAK/$1.age" --checksum
  rclone cat "$UZAK/$1.age" | age -d -i "$G/k" > "$T/$1"; rm -f "$T/$1.age"; [ "$(stat -c %s "$T/$1")" -gt 1000 ]; }
SAY="select (select count(*) from pg_tables where schemaname='public')||' '||coalesce((select sum((xpath('/row/c/text()',query_to_xml(format('select count(*) c from public.%I',tablename),false,true,'')))[1]::text::bigint) from pg_tables where schemaname='public'),0)"
pg() { # $1 dosya adi  $2 canli konteyner  $3 kullanici  $4 veritabani
  local img y c i; img=$(docker inspect -f '{{.Config.Image}}' "$2")
  docker rm -fv "$C" >/dev/null 2>&1 || true
  docker run -d --name "$C" --network none --memory 1g --cpus 1 -e POSTGRES_HOST_AUTH_METHOD=trust -e POSTGRES_USER="$3" -e POSTGRES_DB="$4" "$img" >/dev/null
  for i in $(seq 60); do docker exec "$C" pg_isready -q -h 127.0.0.1 -U "$3" -d "$4" && break; sleep 1; done
  gunzip -c "$T/$1" | docker exec -i "$C" psql -q -v ON_ERROR_STOP=1 -U "$3" -d "$4" >/dev/null
  y=$(docker exec "$C" psql -U "$3" -d "$4" -Atc "$SAY"); c=$(docker exec "$2" psql -U "$3" -d "$4" -Atc "$SAY"); docker rm -fv "$C" >/dev/null
  echo "$1: yedekten ${y% *} tablo ${y#* } kayit, canlida ${c% *} tablo ${c#* } kayit"
  # Yedek birkac saatlik olabilir; kayitlarin yarisindan azi gelmisse bozuk say.
  [ "${y% *}" -gt 0 ] && [ $(( ${y% *} * 10 )) -ge $(( ${c% *} * 9 )) ] && [ $(( ${y#* } * 2 )) -ge "${c#* }" ]; }
case $SET in
monitor)
  S=$(ls -1d "${KUTU:-/opt/monitor-backups}"/*/ | tail -1); echo "Denenen: $S"
  for d in authentik umami glitchtip; do tur "$d.sql.gz" < "$S$d-db.sql.gz"; pg "$d.sql.gz" "$d-$d-db-1" "$d" "$d"; done
  tur kuma.db.gz < "${S}kuma.db.gz"; gunzip -c "$T/kuma.db.gz" > "$T/kuma.db"
  python3 -I -c 'import sqlite3,sys; c=sqlite3.connect(sys.argv[1]); n=c.execute("select count(*) from monitor").fetchone()[0]; assert c.execute("pragma integrity_check").fetchone()[0]=="ok" and n>0; print("kuma:",n,"site")' "$T/kuma.db" ;;
lisans)
  D=$(ls -t "${KUTU:-/opt/license-server/backups/daily}"/license_server_*.sql.gz | head -1); P=$(docker ps -qf name=licenseserver_postgres | head -1); echo "Denenen: $D"
  U=$(docker exec "$P" printenv POSTGRES_USER); B=$(docker exec "$P" printenv POSTGRES_DB); tur lisans.sql.gz < "$D"; pg lisans.sql.gz "$P" "$U" "$B" ;;
kurumsal)
  P=$(docker ps -qf name=redwall_postgres | head -1); docker exec "$P" pg_dump -U redwall -d redwall --no-owner --no-acl | gzip | tur kurumsal.sql.gz; pg kurumsal.sql.gz "$P" redwall redwall ;;
*) echo "bilinmeyen set"; exit 1;;
esac
OK=1
