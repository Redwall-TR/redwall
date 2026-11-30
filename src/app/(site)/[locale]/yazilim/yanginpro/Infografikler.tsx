import type { CSSProperties } from 'react';
import { ACCENT } from '@/lib/theme';
import type { Locale } from '@/lib/locales';
import './yanginpro.css';

// Saf SVG/CSS infografikler (sunucu bileşeni, JS yok). Animasyonlar yanginpro.css'te;
// "hareketi azalt" açıkken durup tam hâlinde görünürler. Dekoratif çizimler aria-hidden,
// anlamı taşıyan metin HTML'de durur (ekran okuyucu + mobilde okunur boyut).

const i = (n: number) => ({ '--i': n }) as CSSProperties;

function Ok({ dikey = false }: { dikey?: boolean }) {
  return (
    <svg
      viewBox="0 0 80 24"
      className={dikey ? 'h-12 w-6 rotate-90' : 'h-6 w-20'}
      fill="none"
      aria-hidden
    >
      <path d="M2 12h68" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" className="yp-akis-hat" />
      <path d="m66 5 8 7-8 7" stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Bina modeli → kural motoru → rapor akışı. */
export function AkisInfografik({ m }: { m: AkisMetni }) {
  const kart = 'flex flex-1 flex-col items-center rounded-2xl border border-border bg-surface p-6 text-center shadow-sm';
  return (
    <div className="flex flex-col items-stretch gap-3 md:flex-row md:items-center">
      {/* 1. Bina modeli */}
      <div className={kart}>
        <svg viewBox="0 0 160 120" className="h-28 w-full max-w-[12rem]" aria-hidden>
          {[0, 1, 2, 3].map((k) => (
            <g key={k} transform={`translate(30 ${86 - k * 22})`}>
              <rect width="100" height="20" rx="3" className="fill-background stroke-border" strokeWidth="1.5" />
              {[0, 1, 2, 3].map((p) => (
                <rect key={p} x={10 + p * 22} y="6" width="12" height="8" rx="1.5" className="fill-border" />
              ))}
            </g>
          ))}
          <rect x="30" y="20" width="100" height="20" rx="3" fill="none" stroke={ACCENT} strokeWidth="2" />
          <circle cx="136" cy="30" r="6" fill={ACCENT} className="yp-nabiz" />
          <circle cx="136" cy="30" r="4" fill={ACCENT} />
        </svg>
        <h3 className="mt-4 font-display text-lg font-bold text-foreground">{m.bina}</h3>
        <p className="mt-1 text-sm text-muted">{m.binaAlt}</p>
      </div>

      <div className="flex justify-center">
        <span className="hidden md:block"><Ok /></span>
        <span className="md:hidden"><Ok dikey /></span>
      </div>

      {/* 2. Kural motoru */}
      <div className={kart}>
        <svg viewBox="0 0 160 120" className="h-28 w-full max-w-[12rem]" aria-hidden>
          <rect x="20" y="6" width="120" height="108" rx="8" className="fill-background stroke-border" strokeWidth="1.5" />
          <rect x="30" y="14" width="48" height="14" rx="7" fill={ACCENT} />
          <rect x="82" y="14" width="48" height="14" rx="7" fill="none" className="stroke-border" strokeWidth="1.5" strokeDasharray="3 3" />
          {[0, 1, 2, 3, 4].map((r) => (
            <g key={r} transform={`translate(30 ${40 + r * 14})`}>
              <rect width="8" height="8" rx="2" className={r === 2 ? 'fill-amber' : 'fill-green-500'} />
              <rect x="14" y="2" width={70 - (r % 3) * 12} height="4" rx="2" className="fill-border" />
            </g>
          ))}
          <rect x="24" y="36" width="112" height="16" rx="4" fill={ACCENT} opacity="0.12" className="yp-tara" style={{ '--yp-tara-mesafe': '56px' } as CSSProperties} />
        </svg>
        <h3 className="mt-4 font-display text-lg font-bold text-foreground">{m.motor}</h3>
        <p className="mt-1 text-sm text-muted">{m.motorAlt}</p>
      </div>

      <div className="flex justify-center">
        <span className="hidden md:block"><Ok /></span>
        <span className="md:hidden"><Ok dikey /></span>
      </div>

      {/* 3. Rapor */}
      <div className={kart}>
        <svg viewBox="0 0 160 120" className="h-28 w-full max-w-[12rem]" aria-hidden>
          <path d="M42 6h62l16 16v92H42z" className="fill-background stroke-border" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M104 6v16h16" className="stroke-border" strokeWidth="1.5" fill="none" />
          <rect x="52" y="14" width="40" height="6" rx="3" fill={ACCENT} />
          {[0, 1, 2, 3, 4].map((r) => (
            <g key={r} transform={`translate(52 ${32 + r * 14})`}>
              <circle cx="3" cy="3" r="3" className={r === 1 ? 'fill-red-500' : 'fill-green-500'} />
              <rect x="10" y="1" width={50 - (r % 2) * 14} height="4" rx="2" className="fill-border yp-satir" style={i(r)} />
            </g>
          ))}
          <rect x="52" y="102" width="56" height="6" rx="3" className="fill-muted" opacity="0.35" />
        </svg>
        <h3 className="mt-4 font-display text-lg font-bold text-foreground">{m.rapor}</h3>
        <p className="mt-1 text-sm text-muted">{m.raporAlt}</p>
      </div>
    </div>
  );
}
export type AkisMetni = { bina: string; binaAlt: string; motor: string; motorAlt: string; rapor: string; raporAlt: string };

/** Yönetmelik zaman çizelgesi: 2007 → RG yayımı → bugün → 1/1/2028 yürürlük. */
export function ZamanCizelgesi({ adimlar, bugunIndex }: { adimlar: { tarih: string; baslik: string; metin: string }[]; bugunIndex: number }) {
  return (
    <ol className="relative grid gap-8 md:grid-cols-4 md:gap-4">
      <span className="absolute left-[11px] top-3 bottom-3 w-0.5 bg-border md:left-3 md:right-3 md:top-[11px] md:bottom-auto md:h-0.5 md:w-auto" aria-hidden />
      {adimlar.map((a, k) => {
        const bugun = k === bugunIndex;
        const gecmis = k < bugunIndex;
        return (
          <li key={k} className="relative pl-10 md:pl-0 md:pt-10">
            <span
              className={`absolute left-0 top-0 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 ${bugun ? 'yp-bugun' : ''}`}
              style={{
                borderColor: gecmis || bugun ? ACCENT : 'var(--border)',
                backgroundColor: gecmis ? ACCENT : 'var(--background)',
              }}
              aria-hidden
            >
              {bugun && <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: ACCENT }} />}
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: bugun ? ACCENT : undefined }}>
              <span className={bugun ? '' : 'text-muted'}>{a.tarih}</span>
            </p>
            <p className="mt-1 font-display font-bold text-foreground">{a.baslik}</p>
            <p className="mt-1 text-sm leading-relaxed text-muted">{a.metin}</p>
          </li>
        );
      })}
    </ol>
  );
}

/** Aynı bina, iki yönetmelik: soldaki canlı analiz, sağdaki hazırlanan ön değerlendirme. */
export function IkiYonetmelik({ m }: { m: IkiYonetmelikMetni }) {
  const satirlar = m.basliklar;
  const dolu = [92, 78, 85, 64];
  const yeni = [81, 70, 77, 58]; // ponytail: temsili oranlar (metin.temsili notuyla birlikte)
  return (
    <>
    <div className="grid gap-5 lg:grid-cols-2">
      <div className="rounded-2xl border-2 bg-surface p-6" style={{ borderColor: ACCENT }}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-xl font-bold text-foreground">BYKHY-2007</p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-700 dark:text-green-400">
            <span className="h-1.5 w-1.5 rounded-full bg-green-500" aria-hidden />
            {m.solDurum}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted">{m.solAlt}</p>
        <ul className="mt-6 space-y-4">
          {satirlar.map((s, k) => (
            <li key={s}>
              <div className="flex justify-between text-sm">
                <span className="text-foreground">{s}</span>
                <span className="font-semibold text-foreground">%{dolu[k]}</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-border">
                <div className="h-full rounded-full yp-cubuk" style={{ width: `${dolu[k]}%`, backgroundColor: ACCENT, ...i(k) }} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-lg bg-background px-3 py-2 text-xs text-muted">
          {m.dayanak} <strong className="text-foreground">BYKHY-2007</strong>
        </p>
      </div>

      <div className="rounded-2xl border-2 border-amber/60 bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-display text-xl font-bold text-foreground">BYY-2026</p>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber/15 px-3 py-1 text-xs font-semibold text-amber-700 dark:text-amber">
            <span className="h-1.5 w-1.5 rounded-full bg-amber yp-bugun" aria-hidden />
            {m.sagDurum}
          </span>
        </div>
        <p className="mt-1 text-sm text-muted">{m.sagAlt}</p>
        <ul className="mt-6 space-y-4">
          {satirlar.map((s, k) => (
            <li key={s}>
              <div className="flex justify-between text-sm">
                <span className="text-foreground">{s}</span>
                <span className="font-semibold text-foreground">%{yeni[k]}</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-border">
                <div className="h-full rounded-full bg-amber yp-cubuk" style={{ width: `${yeni[k]}%`, ...i(k + 2) }} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-lg bg-background px-3 py-2 text-xs text-muted">{m.sagNot}</p>
      </div>
    </div>
    <p className="mt-3 text-xs text-muted">{m.temsili}</p>
    </>
  );
}
export type IkiYonetmelikMetni = {
  basliklar: string[];
  solDurum: string;
  solAlt: string;
  dayanak: string;
  temsili: string;
  sagDurum: string;
  sagAlt: string;
  sagNot: string;
};

/** Yerinde kontrol listesi: maddeler sırayla işaretlenir. */
export function KontrolListesi({ maddeler, baslik, locale }: { maddeler: { ad: string; madde: string }[]; baslik: string; locale: Locale }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <p className="font-display text-lg font-bold text-foreground">{baslik}</p>
        <span className="text-xs text-muted">{locale === 'tr' ? 'Dayanak: BYKHY-2007' : 'Basis: BYKHY-2007'}</span>
      </div>
      <ul className="mt-5 divide-y divide-border">
        {maddeler.map((m, k) => (
          <li key={m.ad} className="yp-madde flex items-center gap-3 py-3" style={i(k)}>
            <svg viewBox="0 0 24 24" className="h-6 w-6 flex-shrink-0" fill="none" aria-hidden>
              <rect x="1.5" y="1.5" width="21" height="21" rx="6" className="stroke-border" strokeWidth="1.5" />
              <path d="m7 12.5 3.2 3.2L17 9" stroke={ACCENT} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="yp-tik" />
            </svg>
            <span className="flex-1 text-sm text-foreground">{m.ad}</span>
            <span className="rounded-md bg-background px-2 py-0.5 font-mono text-[11px] text-muted">{m.madde}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
