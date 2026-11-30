import type { CSSProperties, ReactNode } from 'react';
import { ACCENT } from '@/lib/theme';
import type { Locale } from '@/lib/locales';
import { Gorunur } from './Gorunur';
import './yanginpro.css';

// Temsili arayüz sahneleri. Ürünün ne yaptığını anlatır ama gerçek arayüzün yerleşimini,
// menülerini ve formlarını göstermez (kopyalanmaya karşı). Gerçek arayüz yalnız canlı demoda.
// Sayılar ve bina adları kurgusaldır.

const v = (o: Record<string, string | number>) => o as CSSProperties;

/** Ekrana girince sayan sayı. Ekran okuyucu son değeri okur. */
function Sayac({ deger, on, son }: { deger: number; on?: string; son?: string }) {
  return (
    <>
      <span aria-hidden>
        {on}
        <span className="yp-sayac tabular-nums" style={v({ '--yp-n': deger })} />
        {son}
      </span>
      <span className="sr-only">
        {on}
        {deger}
        {son}
      </span>
    </>
  );
}

/** Ortak çerçeve: gerçek uygulama kabuğunu taklit etmeyen sade kart. */
function Cerceve({ etiket, children, aria }: { etiket: string; children: ReactNode; aria: string }) {
  return (
    <Gorunur className="overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl shadow-black/10">
      <figure role="img" aria-label={aria} className="m-0">
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: ACCENT }} aria-hidden />
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{etiket}</span>
          <span className="ml-auto rounded-full bg-background px-2 py-0.5 text-[10px] font-medium text-muted">YangınPro</span>
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </figure>
    </Gorunur>
  );
}

function Halka({ deger, renk = ACCENT, gecikme = '0s', boyut = 'h-24 w-24', children }: { deger: number; renk?: string; gecikme?: string; boyut?: string; children?: ReactNode }) {
  return (
    <div className={`relative ${boyut}`}>
      <svg viewBox="0 0 40 40" className="h-full w-full -rotate-90" aria-hidden>
        <circle cx="20" cy="20" r="16" fill="none" className="stroke-border" strokeWidth="4" />
        <circle
          cx="20" cy="20" r="16" fill="none" stroke={renk} strokeWidth="4" strokeLinecap="round"
          pathLength={100} strokeDasharray={`${deger} 100`} className="yp-halka" style={v({ '--gecikme': gecikme })}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">{children}</div>
    </div>
  );
}

const Rozet = ({ children, ton }: { children: ReactNode; ton: 'kirmizi' | 'amber' | 'yesil' | 'gri' }) => {
  const t = {
    kirmizi: 'bg-red-500/10 text-red-700 dark:text-red-400',
    amber: 'bg-amber/15 text-amber-700 dark:text-amber',
    yesil: 'bg-green-500/10 text-green-700 dark:text-green-400',
    gri: 'bg-background text-muted',
  }[ton];
  return <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-semibold ${t}`}>{children}</span>;
};

// ── Metinler ────────────────────────────────────────────────────────────────

const M = {
  tr: {
    panel: {
      etiket: 'Uygunluk paneli', aria: 'Temsili panel: 148 bina, ortalama yüzde 82 uygunluk, 222 açık eksik; artan uygunluk trendi ve en sık eksikler',
      kpi: ['Bina', 'Ortalama uygunluk', 'Açık eksik'], trend: 'Uygunluk trendi · 6 ay', eksik: 'En sık eksikler',
      eksikler: ['Kaçış mesafesi', 'Yangın dolabı kapsaması', 'Acil aydınlatma'],
    },
    kroki: {
      etiket: 'Kat krokisi · kaçış', aria: 'Temsili kat planı: en elverişsiz noktadan çıkışa yürüme yolu 8,8 metre, izin verilen 15 metre, sonuç uygun',
      nokta: 'En elverişsiz nokta', cikis: 'Çıkış', olculen: 'Yürüme yolu', izin: 'İzin verilen (tek yön)', sonuc: 'Uygun', mekan: ['Ofis', 'Toplantı', 'Arşiv', 'Ofis', 'Merdiven'], koridor: 'Kaçış koridoru',
    },
    rapor: {
      etiket: 'Uygunluk raporu', aria: 'Temsili rapor: değerlendirme dayanağı BYKHY-2007, uygunluk yüzde 78, dört bulgu madde atıflarıyla',
      bina: 'Örnek bina · 5 kat', dayanak: 'Dayanak: BYKHY-2007', byy: 'BYY-2026 · ön değerlendirme', uygunluk: 'uygunluk',
      sayilar: ['Kritik', 'Orta', 'Düşük'],
      bulgular: [
        { ad: 'Kaçış kapısı genişliği yetersiz', madde: 'Md. 33/5-b', ton: 'kirmizi' as const, sev: 'Kritik' },
        { ad: 'Yangın dolabı aralığı aşılmış', madde: 'Md. 94', ton: 'amber' as const, sev: 'Orta' },
        { ad: 'Dedektör yerleşimi eksik', madde: 'Md. 75/5', ton: 'amber' as const, sev: 'Orta' },
        { ad: 'Söndürücü erişimi uygun', madde: 'Md. 99/4', ton: 'yesil' as const, sev: 'Uygun' },
      ],
    },
    risk: {
      etiket: 'Bölge risk görünümü', aria: 'Temsili risk dağılımı: 148 binanın 11i yüksek, 24ü orta, 61i düşük, 52si minimal risk; bölgelere göre bina sayıları ve öncelikli denetimler',
      dilimler: ['Yüksek', 'Orta', 'Düşük', 'Minimal'], bina: 'bina', bolge: 'Bölgelere göre', bolgeler: ['Merkez', 'Kuzey', 'Sahil', 'Sanayi'],
      oncelik: 'Öncelikli denetim', oncelikler: [{ ad: 'Liman Otel', not: '4 kritik bulgu' }, { ad: 'Meydan Kültür Merkezi', not: '3 kritik bulgu' }],
    },
    karsilastirma: {
      etiket: 'Analiz karşılaştırma', aria: 'Temsili karşılaştırma: ilk analizde yüzde 61, iyileştirme sonrası yüzde 88 uygunluk; giderilen eksikler listesi',
      ilk: 'İlk analiz', son: 'Yeniden analiz', giderilen: 'Giderilen eksikler',
      maddeler: ['Acil aydınlatma tamamlandı', 'Yangın kapıları değiştirildi', 'Algılama sistemi genişletildi'], fark: 'puan iyileşme',
    },
  },
  en: {
    panel: {
      etiket: 'Compliance dashboard', aria: 'Illustrative dashboard: 148 buildings, 82 percent average compliance, 222 open deficiencies; rising compliance trend and most common deficiencies',
      kpi: ['Buildings', 'Avg. compliance', 'Open deficiencies'], trend: 'Compliance trend · 6 months', eksik: 'Most common deficiencies',
      eksikler: ['Escape distance', 'Hose-reel coverage', 'Emergency lighting'],
    },
    kroki: {
      etiket: 'Floor plan · escape', aria: 'Illustrative floor plan: walking path from worst-case point to exit is 8.8 metres, permitted 15 metres, compliant',
      nokta: 'Worst-case point', cikis: 'Exit', olculen: 'Walking path', izin: 'Permitted (one way)', sonuc: 'Compliant', mekan: ['Office', 'Meeting', 'Archive', 'Office', 'Stairs'], koridor: 'Escape corridor',
    },
    rapor: {
      etiket: 'Compliance report', aria: 'Illustrative report: assessment basis BYKHY-2007, 78 percent compliance, four findings with article references',
      bina: 'Sample building · 5 floors', dayanak: 'Basis: BYKHY-2007', byy: 'BYY-2026 · preliminary', uygunluk: 'compliance',
      sayilar: ['Critical', 'Medium', 'Low'],
      bulgular: [
        { ad: 'Exit door width insufficient', madde: 'Art. 33/5-b', ton: 'kirmizi' as const, sev: 'Critical' },
        { ad: 'Hose-reel spacing exceeded', madde: 'Art. 94', ton: 'amber' as const, sev: 'Medium' },
        { ad: 'Detector placement incomplete', madde: 'Art. 75/5', ton: 'amber' as const, sev: 'Medium' },
        { ad: 'Extinguisher access compliant', madde: 'Art. 99/4', ton: 'yesil' as const, sev: 'OK' },
      ],
    },
    risk: {
      etiket: 'Regional risk view', aria: 'Illustrative risk distribution of 148 buildings: 11 high, 24 medium, 61 low, 52 minimal; buildings by region and priority inspections',
      dilimler: ['High', 'Medium', 'Low', 'Minimal'], bina: 'buildings', bolge: 'By region', bolgeler: ['Centre', 'North', 'Coast', 'Industrial'],
      oncelik: 'Priority inspection', oncelikler: [{ ad: 'Harbour Hotel', not: '4 critical findings' }, { ad: 'Square Cultural Centre', not: '3 critical findings' }],
    },
    karsilastirma: {
      etiket: 'Analysis comparison', aria: 'Illustrative comparison: 61 percent compliance in the first analysis, 88 percent after remediation; list of resolved deficiencies',
      ilk: 'First analysis', son: 'Re-analysis', giderilen: 'Resolved deficiencies',
      maddeler: ['Emergency lighting completed', 'Fire doors replaced', 'Detection system extended'], fark: 'point improvement',
    },
  },
} satisfies Record<Locale, unknown>;

// ── Sahneler ────────────────────────────────────────────────────────────────

export function PanelSahnesi({ locale }: { locale: Locale }) {
  const m = M[locale].panel;
  const tr = locale === 'tr';
  const kpi: { deger: number; on?: string; son?: string }[] = [{ deger: 148 }, tr ? { deger: 82, on: '%' } : { deger: 82, son: '%' }, { deger: 222 }];
  const cubuk = [38, 31, 27];
  // ponytail: trend eğrisi elle yazılmış temsili yol (viewBox 400x140)
  const cizgi = 'M0 112 C40 104 70 100 100 92 S170 78 200 70 S270 52 300 44 S370 26 400 20';
  return (
    <Cerceve etiket={m.etiket} aria={m.aria}>
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        {m.kpi.map((k, i) => (
          <div key={k} className="rounded-xl border border-border bg-background p-3 sm:p-4">
            <p className="text-[11px] text-muted sm:text-xs">{k}</p>
            <p className="mt-1 font-display text-2xl font-bold sm:text-3xl" style={i === 1 ? { color: ACCENT } : undefined}>
              <Sayac {...kpi[i]} />
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-4 md:grid-cols-5">
        <div className="rounded-xl border border-border bg-background p-4 md:col-span-3">
          <p className="text-xs font-semibold text-foreground">{m.trend}</p>
          <svg viewBox="0 0 400 140" className="mt-3 h-36 w-full" preserveAspectRatio="none" aria-hidden>
            {[35, 70, 105].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} className="stroke-border" strokeDasharray="3 5" />)}
            <path d={`${cizgi} L400 140 L0 140 Z`} fill={ACCENT} opacity="0.08" />
            <path d={cizgi} fill="none" stroke={ACCENT} strokeWidth="3" strokeLinecap="round" pathLength={1} className="yp-ciz" />
            <circle cx="400" cy="20" r="5" fill={ACCENT} className="yp-nabiz" />
          </svg>
        </div>
        <div className="rounded-xl border border-border bg-background p-4 md:col-span-2">
          <p className="text-xs font-semibold text-foreground">{m.eksik}</p>
          <ul className="mt-3 space-y-3">
            {m.eksikler.map((e, i) => (
              <li key={e}>
                <div className="flex justify-between text-xs"><span className="text-foreground">{e}</span><span className="text-muted">%{cubuk[i]}</span></div>
                <div className="mt-1 h-1.5 rounded-full bg-border">
                  <div className="h-full rounded-full bg-red-500 yp-buyu" style={{ width: `${cubuk[i] * 2}%`, ...v({ '--i': i, '--gecikme': '.4s' }) }} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Cerceve>
  );
}

export function KrokiSahnesi({ locale }: { locale: Locale }) {
  const m = M[locale].kroki;
  const yol = 'M70 62 L70 142 L392 142';
  return (
    <Cerceve etiket={m.etiket} aria={m.aria}>
      <div className="grid gap-5 sm:grid-cols-5">
        <svg viewBox="0 0 420 260" className="w-full sm:col-span-3" aria-hidden>
          <defs>
            <pattern id="yp-tarama" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <line x1="0" y1="0" x2="0" y2="8" stroke={ACCENT} strokeWidth="1.5" opacity="0.25" />
            </pattern>
          </defs>
          {/* koridor */}
          <rect x="14" y="122" width="392" height="40" fill="url(#yp-tarama)" />
          {/* dış duvar (çıkışta boşluk) */}
          <path d="M406 122 V14 H14 V246 H406 V162" fill="none" className="stroke-foreground" strokeWidth="5" strokeLinejoin="round" />
          {/* iç duvarlar, kapı boşluklarıyla */}
          <path d="M14 122 H52 M88 122 H170 M206 122 H300 M336 122 H406" className="stroke-foreground" strokeWidth="3" fill="none" />
          <path d="M14 162 H120 M156 162 H260 M296 162 H330" className="stroke-foreground" strokeWidth="3" fill="none" />
          <path d="M140 14 V122 M270 14 V122 M190 162 V246 M330 162 V246" className="stroke-foreground" strokeWidth="3" fill="none" />
          {/* merdiven */}
          {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1="342" x2="400" y1={176 + k * 11} y2={176 + k * 11} className="stroke-muted" strokeWidth="1.5" />)}
          {/* mekân adları */}
          {[[76, 70], [205, 70], [338, 70], [100, 210], [365, 238]].map(([x, y], k) => (
            <text key={k} x={x} y={k === 4 ? y : y + 30} textAnchor="middle" className="fill-muted" fontSize="11">{m.mekan[k]}</text>
          ))}
          <text x="230" y="157" textAnchor="middle" fontSize="10" fill={ACCENT} opacity="0.8">{m.koridor}</text>
          {/* yürüme yolu */}
          <path d={yol} fill="none" stroke={ACCENT} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="yp-ciz" style={v({ '--gecikme': '.3s' })} />
          <circle cx="70" cy="62" r="9" fill={ACCENT} className="yp-nabiz" />
          <circle cx="70" cy="62" r="6" fill={ACCENT} />
          {/* çıkış */}
          <g transform="translate(392 130)">
            <rect x="-2" y="-2" width="26" height="28" rx="4" className="fill-green-500" />
            <path d="M6 6 h10 M11 1 l5 5 -5 5" stroke="#fff" strokeWidth="2.2" fill="none" strokeLinecap="round" transform="translate(0 6)" />
          </g>
        </svg>
        <dl className="space-y-3 text-sm sm:col-span-2 sm:self-center">
          <div className="yp-belir" style={v({ '--i': 0, '--gecikme': '.6s' })}>
            <dt className="text-xs text-muted">{m.olculen}</dt>
            <dd className="font-display text-2xl font-bold text-foreground">8,8 m</dd>
          </div>
          <div className="yp-belir" style={v({ '--i': 1, '--gecikme': '.6s' })}>
            <dt className="text-xs text-muted">{m.izin}</dt>
            <dd className="font-display text-2xl font-bold text-foreground">15 m</dd>
          </div>
          <div className="yp-belir" style={v({ '--i': 2, '--gecikme': '1.2s' })}>
            <dt className="sr-only">{m.nokta}</dt>
            <dd><Rozet ton="yesil">✓ {m.sonuc} · Ek-5/B</Rozet></dd>
          </div>
        </dl>
      </div>
    </Cerceve>
  );
}

export function RaporSahnesi({ locale }: { locale: Locale }) {
  const m = M[locale].rapor;
  const sayi = [1, 2, 4];
  return (
    <Cerceve etiket={m.etiket} aria={m.aria}>
      <div className="flex flex-wrap items-center gap-2">
        <p className="mr-auto font-display font-bold text-foreground">{m.bina}</p>
        <span className="rounded-full px-2.5 py-1 text-[11px] font-semibold text-white" style={{ backgroundColor: ACCENT }}>{m.dayanak}</span>
        <Rozet ton="amber">{m.byy}</Rozet>
      </div>
      <div className="mt-5 flex items-center gap-5">
        <Halka deger={78}>
          <div className="text-center">
            <p className="font-display text-xl font-bold text-foreground">{locale === 'tr' ? <Sayac deger={78} on="%" /> : <Sayac deger={78} son="%" />}</p>
            <p className="text-[10px] text-muted">{m.uygunluk}</p>
          </div>
        </Halka>
        <dl className="grid flex-1 grid-cols-3 gap-2 text-center">
          {m.sayilar.map((s, i) => (
            <div key={s} className="rounded-lg bg-background px-2 py-2">
              <dd className={`font-display text-xl font-bold ${['text-red-600', 'text-amber-600', 'text-foreground'][i]}`}><Sayac deger={sayi[i]} /></dd>
              <dt className="text-[11px] text-muted">{s}</dt>
            </div>
          ))}
        </dl>
      </div>
      <ul className="mt-5 divide-y divide-border rounded-xl border border-border">
        {m.bulgular.map((b, i) => (
          <li key={b.ad} className="yp-belir flex items-center gap-3 px-3 py-2.5 text-sm" style={v({ '--i': i, '--gecikme': '.5s' })}>
            <span className={`h-2 w-2 flex-shrink-0 rounded-full ${{ kirmizi: 'bg-red-500', amber: 'bg-amber', yesil: 'bg-green-500' }[b.ton]}`} aria-hidden />
            <span className="flex-1 text-foreground">{b.ad}</span>
            <span className="hidden font-mono text-[11px] text-muted sm:inline">{b.madde}</span>
            <Rozet ton={b.ton}>{b.sev}</Rozet>
          </li>
        ))}
      </ul>
    </Cerceve>
  );
}

export function RiskSahnesi({ locale }: { locale: Locale }) {
  const m = M[locale].risk;
  const veri = [11, 24, 61, 52];
  const renk = ['#ef4444', '#f59e0b', '#3b82f6', '#22c55e'];
  const C = 2 * Math.PI * 50; // ≈314
  const toplam = veri.reduce((a, b) => a + b, 0);
  const baslar = veri.map((_, i) => veri.slice(0, i).reduce((a, d) => a + (d / toplam) * C, 0));
  const bolge = [54, 38, 29, 27];
  return (
    <Cerceve etiket={m.etiket} aria={m.aria}>
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex items-center gap-4">
          <div className="relative h-32 w-32 flex-shrink-0">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden>
              {veri.map((d, i) => (
                <circle key={i} cx="60" cy="60" r="50" fill="none" stroke={renk[i]} strokeWidth="14"
                  strokeDasharray={`${(d / toplam) * C - 2} 400`} strokeDashoffset={-baslar[i]} className="yp-dilim" style={v({ '--i': i })} />
              ))}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-display text-2xl font-bold text-foreground"><Sayac deger={toplam} /></span>
              <span className="text-[10px] text-muted">{m.bina}</span>
            </div>
          </div>
          <ul className="space-y-1.5 text-xs">
            {m.dilimler.map((d, i) => (
              <li key={d} className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: renk[i] }} aria-hidden />
                <span className="text-foreground">{d}</span>
                <span className="ml-auto pl-3 font-semibold text-foreground">{veri[i]}</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold text-foreground">{m.bolge}</p>
          <ul className="mt-2 space-y-2">
            {m.bolgeler.map((b, i) => (
              <li key={b} className="flex items-center gap-2 text-xs">
                <span className="w-16 text-muted">{b}</span>
                <div className="h-2 flex-1 rounded-full bg-border">
                  <div className="h-full rounded-full yp-buyu" style={{ width: `${(bolge[i] / 54) * 100}%`, backgroundColor: ACCENT, ...v({ '--i': i, '--gecikme': '.3s' }) }} />
                </div>
                <span className="w-6 text-right font-semibold text-foreground">{bolge[i]}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-5 text-xs font-semibold text-foreground">{m.oncelik}</p>
      <ul className="mt-2 grid gap-2 sm:grid-cols-2">
        {m.oncelikler.map((o, i) => (
          <li key={o.ad} className="yp-belir flex items-center justify-between rounded-lg border border-red-500/30 bg-red-500/5 px-3 py-2 text-xs" style={v({ '--i': i, '--gecikme': '.9s' })}>
            <span className="font-semibold text-foreground">{o.ad}</span>
            <Rozet ton="kirmizi">{o.not}</Rozet>
          </li>
        ))}
      </ul>
    </Cerceve>
  );
}

export function KarsilastirmaSahnesi({ locale }: { locale: Locale }) {
  const m = M[locale].karsilastirma;
  const tr = locale === 'tr';
  const yuzde = (n: number) => (tr ? <Sayac deger={n} on="%" /> : <Sayac deger={n} son="%" />);
  return (
    <Cerceve etiket={m.etiket} aria={m.aria}>
      <div className="flex items-center justify-center gap-4 sm:gap-8">
        <div className="text-center">
          <Halka deger={61} renk="#f59e0b"><span className="font-display text-xl font-bold text-foreground">{yuzde(61)}</span></Halka>
          <p className="mt-2 text-xs text-muted">{m.ilk}</p>
        </div>
        <div className="flex flex-col items-center">
          <svg viewBox="0 0 80 24" className="h-6 w-16" fill="none" aria-hidden>
            <path d="M2 12h68" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" className="yp-akis-hat" />
            <path d="m66 5 8 7-8 7" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="mt-1 text-xs font-semibold" style={{ color: ACCENT }}>+<Sayac deger={27} /> <span className="font-normal text-muted">{m.fark}</span></span>
        </div>
        <div className="text-center">
          <Halka deger={88} renk="#22c55e" gecikme=".6s"><span className="font-display text-xl font-bold text-foreground">{yuzde(88)}</span></Halka>
          <p className="mt-2 text-xs text-muted">{m.son}</p>
        </div>
      </div>
      <p className="mt-6 text-xs font-semibold text-foreground">{m.giderilen}</p>
      <ul className="mt-2 space-y-2">
        {m.maddeler.map((d, i) => (
          <li key={d} className="yp-belir flex items-center gap-2 rounded-lg bg-background px-3 py-2 text-sm text-foreground" style={v({ '--i': i, '--gecikme': '1s' })}>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-500/15 text-xs text-green-700 dark:text-green-400" aria-hidden>✓</span>
            {d}
          </li>
        ))}
      </ul>
    </Cerceve>
  );
}

export const SAHNE = { risk: RiskSahnesi, kroki: KrokiSahnesi, karsilastirma: KarsilastirmaSahnesi } as const;
export type SahneAdi = keyof typeof SAHNE;
