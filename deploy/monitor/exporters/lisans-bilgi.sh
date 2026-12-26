#!/usr/bin/env bash
# Lisans sunucusu: müşteri/lisans sayıları -> textfile -> Prometheus (saatte bir). Yalnız okur.
# Lisans anahtarı, e-posta, telefon, IP ALINMAZ; müşteri adı bakım bitişini göstermek için gider.
set -euo pipefail
TF=${TF:-/var/lib/node_exporter/textfile}; P=${P:-$(docker ps -qf name=licenseserver_postgres | head -1)}; [ -n "$P" ]
T=$(mktemp "$TF/.lisans-bilgi.XXXXXX"); trap 'rm -f "$T"' EXIT
docker exec -i "$P" sh -c 'psql -q -v ON_ERROR_STOP=1 -At -U "$POSTGRES_USER" -d "$POSTGRES_DB"' > "$T" <<'S'
set default_transaction_read_only = on;
-- to_json: ad içindeki tırnak ve ters bölüyü Prometheus'un beklediği biçimde kaçırır
with l as (
  select left(l.id::text,8) id, to_json(regexp_replace(c.name,'[[:cntrl:]]',' ','g'))::text musteri,
         to_json(coalesce(p.name,'Diğer'))::text urun, l.maintenance_expires_at bitis, a.son, to_json(coalesce(a.surum,'-'))::text surum
  from licenses l join customers c on c.id=l.customer_id and c.deleted_at is null and c.is_active
  left join products p on p.id=l.product_id
  left join lateral (select last_seen_at son, app_version surum from license_activations where license_id=l.id order by last_seen_at desc limit 1) a on true
  where not l.is_revoked and l.replaced_by_license_id is null)
select 'redwall_lisans_musteri '||count(*) from customers where deleted_at is null and is_active
union all select format('redwall_lisans_adet{urun=%s,durum="%s"} %s',urun,d,count(*)) from (select urun, case when bitis<now() at time zone 'utc' then 'bakimi_bitmis' else 'gecerli' end d from l) x group by urun,d
union all select format('redwall_lisans_bakim_bitis_timestamp{lisans="%s",musteri=%s,urun=%s} %s',id,musteri,urun,extract(epoch from bitis)::bigint) from l
union all select format('redwall_lisans_son_gorulme_timestamp{lisans="%s",musteri=%s,urun=%s,surum=%s} %s',id,musteri,urun,surum,extract(epoch from son)::bigint) from l where son is not null
union all select 'redwall_lisans_bilgi_timestamp '||extract(epoch from now())::bigint;
S
grep -q '^redwall_lisans_bilgi_timestamp ' "$T"; chmod 644 "$T"; mv -f "$T" "$TF/lisans-bilgi.prom"; trap - EXIT
echo "Tamam: $(grep -c . "$TF/lisans-bilgi.prom") satir"
