#!/usr/bin/env python3
"""Pazartesi sabahı haftalık özet e-postası. Yalnız okur; Prometheus ve Loki'ye sorar. --yaz: göndermeden ekrana yaz."""
import html, json, smtplib, subprocess, sys, time, urllib.parse, urllib.request
from email.message import EmailMessage

SIFRE = "/opt/monitor/secrets/alertmanager/smtp_password"
KIMDEN, KIME = "no-reply@redwall.tr", "admin@redwall.tr"
SUNUCU = {"redwall-erp": "ERP", "redwall-kurumsal": "Kurumsal", "redwall-license": "Lisans", "redwall-monitor": "Monitör", "yanginpro-test": "SaaS", "yanginpro-shtest": "SH test"}
YEDEK = {"yanginpro-test-db": "YANGINPRO test", "monitor-box": "Monitör", "lisans": "Lisans", "lisans-imaj": "Kararlı sürüm imajları", "kurumsal": "Kurumsal site", "erp": "ERP"}


def adres(servis, port, ortam=__import__("os").environ):
    if ortam.get(servis.upper()): return ortam[servis.upper()]
    ip = subprocess.check_output(["docker", "inspect", "-f", '{{(index .NetworkSettings.Networks "monitor_monitor-net").IPAddress}}', f"monitor-{servis}-1"], text=True).strip()
    return f"http://{ip}:{port}"


def sor(taban, yol, q):
    with urllib.request.urlopen(f"{taban}{yol}?" + urllib.parse.urlencode({"query": q}), timeout=60) as c:
        return [(r["metric"], float(r["value"][1])) for r in json.load(c)["data"]["result"]]


def topla(p, l):
    """(bölümler, dikkat) — bölüm: (başlık, [satır]); dikkat: elle bakılacaklar."""
    P = lambda q: sor(p, "/api/v1/query", q)
    L = lambda q: sor(l, "/loki/api/v1/query", q)
    b, d, simdi = [], [], time.time()
    s = []
    for m, v in sorted(P('100*avg_over_time((monitor_status{monitor_type!="group"}==bool 1)[7d:1m])'), key=lambda x: x[1]):
        dk = round((100 - v) / 100 * 10080)
        if dk >= 15: s.append(f'{m["monitor_name"]}: toplam {dk // 60} saat {dk % 60} dakika kapalı kaldı' if dk >= 60 else f'{m["monitor_name"]}: toplam {dk} dakika kapalı kaldı')
    b.append(("Siteler", s or ["Hafta boyunca 15 dakikayı aşan kesinti olmadı."]))
    n = P('count(count by(alertname,instance,set,host)(count_over_time(ALERTS{alertstate="firing",category!="availability"}[7d])))')
    a = P('count(ALERTS{alertstate="firing",category!="availability"})')
    b.append(("Uyarılar", [f"Hafta içinde {int(n[0][1]) if n else 0} ayrı uyarı geldi, şu an {int(a[0][1]) if a else 0} tanesi açık."]))
    if a: d.append(f"{int(a[0][1])} uyarı hâlâ açık")
    s = []
    D = '100*(1-max by(instance)(node_filesystem_avail_bytes{mountpoint="/",fstype="ext4"}%s/node_filesystem_size_bytes{mountpoint="/",fstype="ext4"}%s))'
    eski = {m["instance"]: v for m, v in P(D % (" offset 7d", " offset 7d"))}
    for m, v in sorted(P(D % ("", "")), key=lambda x: -x[1]):
        i = m["instance"]; f = v - eski.get(i, v); ad = SUNUCU.get(i, i)
        s.append(f"{ad}: disk %{v:.0f} dolu" + (f" (bir haftada {f:+.0f} puan)" if abs(f) >= 1 else ""))
        if v >= 80: d.append(f"{ad} diski %{v:.0f} dolu")
    b.append(("Sunucular", s))
    s = []
    for m, v in P("max by(set)(redwall_offsite_backup_last_success_timestamp)"):
        ad, saat = YEDEK.get(m["set"], m["set"]), (simdi - v) / 3600
        s.append(f"{ad}: son yedek {saat:.0f} saat önce Drive'a gitti")
        if saat > 26: d.append(f"{ad} yedeği gecikti")
    for m, v in P("redwall_yedek_deneme_basarili"):
        ad = YEDEK.get(m["set"], m["set"]); s.append(f"{ad}: son geri yükleme denemesi {'başarılı' if v else 'BAŞARISIZ'}")
        if not v: d.append(f"{ad} yedeği denemede açılamadı")
    b.append(("Yedekler", sorted(s)))
    g = {m["host"]: int(v) for m, v in L('sum by (host)(count_over_time({job="auth"} |= "Accepted " [7d]))')}
    r = L('sum(count_over_time({job="auth"} != "Accepted " [7d]))')
    b.append(("Güvenlik", [f"Sunuculara başarılı giriş: " + (", ".join(f"{SUNUCU.get(h, h)} {v}" for h, v in sorted(g.items())) or "yok"), f"Dışarıdan geri çevrilen giriş denemesi: {int(r[0][1]) if r else 0:,}".replace(",", ".") + " (internette olağandır)"]))
    m_ = P("redwall_lisans_musteri"); k = P("sum(redwall_lisans_adet)")
    s = [f"{int(m_[0][1])} etkin müşteri, {int(k[0][1]) if k else 0} lisans"] if m_ else ["Lisans bilgisi alınamadı."]
    if not m_: d.append("lisans bilgisi alınamadı")
    for m, v in sorted(P("redwall_lisans_bakim_bitis_timestamp"), key=lambda x: x[1]):
        g_ = (v - simdi) / 86400
        if 0 <= g_ <= 60: s.append(f'{m["musteri"]} ({m["urun"]}): bakımı {g_:.0f} gün sonra bitiyor'); d.append(f'{m["musteri"]} bakımı {g_:.0f} gün sonra bitiyor') if g_ <= 30 else None
    b.append(("Lisanslar", s))
    for m, v in P("monitor_cert_days_remaining < 14"): d.append(f'{m["monitor_name"]} sertifikası {v:.0f} gün sonra bitiyor')
    return b, d


def ileti(b, d):
    e = EmailMessage(); e["From"] = f"Redwall Monitor <{KIMDEN}>"; e["To"] = KIME
    e["Subject"] = "Haftalık özet: " + (f"{len(d)} konuya bakmanız iyi olur" if d else "her şey yolunda")
    ust = [("Bakmanız iyi olur", d)] if d else []
    e.set_content("\n\n".join(t + ":\n" + "\n".join("- " + x for x in s) for t, s in ust + b))
    h = html.escape
    e.add_alternative('<div style="font:15px/1.5 sans-serif;max-width:600px">' + "".join(f'<h3 style="margin:18px 0 4px;color:{"#c0392b" if t == "Bakmanız iyi olur" else "#222"}">{h(t)}</h3>' + "".join(f"<div>{h(x)}</div>" for x in s) for t, s in ust + b) + '<p style="margin-top:20px"><a href="https://monitor.redwall.tr/d/redwall-duvar">Duvar ekranını aç</a></p></div>', subtype="html")
    return e


if __name__ == "__main__":
    e = ileti(*topla(adres("prometheus", 9090), adres("loki", 3100)))
    if "--yaz" in sys.argv: print(e["Subject"], "\n"); print(e.get_body(("plain",)).get_content()); sys.exit()
    with smtplib.SMTP("smtp.gmail.com", 587, timeout=30) as s:
        s.starttls(context=__import__("ssl").create_default_context()); s.login(KIMDEN, open(SIFRE).read().strip()); s.send_message(e)
    print("Gonderildi:", e["Subject"])
