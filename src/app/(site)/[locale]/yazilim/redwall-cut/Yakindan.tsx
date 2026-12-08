import type { ReactNode } from 'react';
import Image from 'next/image';

import type { RedwallCutArayuz } from '@/data/redwall-cut';

/**
 * Dört özelliğin yakından anlatımı: gruplama, intro kütüphanesi, sosyal medya biçimleri, kare hızı.
 * Şemalar düz HTML'dir (tema renkleriyle açık/koyu kendiliğinden uyar); ekran görüntüleri programın kendi
 * pencerelerinden alınmıştır. Sayılar (ölçü, süre sınırı, eşik) programın README'sindeki tablolardan gelir.
 */

const MISAFIRLER = ['Yılmaz Ailesi', 'Schmidt', 'Ivanov'];
const BICIMLER = [
  { ad: 'reels', oran: '9:16', olcu: '1080×1920', sure: 90, en: 90, boy: 160 },
  { ad: 'gonderi', oran: '4:5', olcu: '1080×1350', sure: 60, en: 104, boy: 130 },
  { ad: 'x', oran: '16:9', olcu: '1920×1080', sure: 140, en: 160, boy: 90 },
] as const;

const kutu = 'rounded-xl border border-border bg-surface p-6';

/** Programın penceresinden alınmış görüntü; açık ve koyu temanın kendi kopyası vardır. */
function Goruntu({ ad, aciklama, boy }: { ad: string; aciklama: string; boy: number }) {
  const ortak = { width: 1600, height: boy, sizes: '(min-width: 1024px) 56vw, 100vw' };
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-xl">
      <Image {...ortak} src={`/images/redwall-cut/yakindan/${ad}-light.jpg`} alt={aciklama} className="block h-auto w-full dark:hidden" />
      <Image {...ortak} src={`/images/redwall-cut/yakindan/${ad}-dark.jpg`} alt={aciklama} className="hidden h-auto w-full dark:block" />
    </div>
  );
}

/** Zaman çizgisi: üç video kümesi, aralarında uzun boşluk; her küme bir misafirin klasörü olur. */
function GruplamaSemasi({ m }: { m: RedwallCutArayuz['yakindan']['gruplama'] }) {
  return (
    <figure className={kutu} role="img" aria-label={m.sema}>
      <div className="flex items-stretch gap-2">
        {MISAFIRLER.map((misafir, i) => (
          <div key={misafir} className="contents">
            {i > 0 && (
              <div className="flex min-w-8 flex-1 flex-col items-center justify-start pt-3">
                <div className="w-full border-t-2 border-dashed border-border" />
                <span className="mt-2 text-center text-xs leading-tight text-muted">{m.bosluk}</span>
              </div>
            )}
            <div className="flex flex-col items-center gap-2">
              <div className="flex gap-1">
                {[0, 1, 2].map((v) => (
                  <span key={v} className="h-7 w-3 rounded-sm bg-primary sm:w-5" />
                ))}
              </div>
              <span className="text-muted" aria-hidden>
                ↓
              </span>
              <div className="rounded-lg border border-primary/40 bg-primary/5 px-2 py-2 text-center sm:px-3">
                <span className="block text-xs text-muted">{m.cekim(i + 1)}</span>
                <span className="block text-sm font-semibold text-foreground">{misafir}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </figure>
  );
}

/** Üç sosyal medya klibinin çerçevesi, gerçek en-boy oranıyla. */
function SosyalSemasi({ m }: { m: RedwallCutArayuz['yakindan']['sosyal'] }) {
  return (
    <figure className={kutu} aria-label={m.sema}>
      <ul className="flex flex-wrap items-end justify-around gap-6">
        {BICIMLER.map((b) => (
          <li key={b.ad} className="flex flex-col items-center gap-3 text-center">
            <div
              className="flex items-center justify-center rounded-lg border-2 border-primary/60 bg-primary/5 font-display text-lg font-bold text-primary"
              style={{ width: b.en, height: b.boy }}
            >
              {b.oran}
            </div>
            <div>
              <span className="block font-semibold text-foreground">{m.adlar[b.ad]}</span>
              <span className="block text-sm text-muted">{b.olcu}</span>
              <span className="block text-sm text-muted">{m.enCok(b.sure)}</span>
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

/** Bir saniyedeki kareler: 30 ve 60; altında klibin hızının nasıl seçildiği. */
function FpsSemasi({ m }: { m: RedwallCutArayuz['yakindan']['fps'] }) {
  return (
    <figure className={kutu} aria-label={m.sema}>
      <figcaption className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">{m.saniye}</figcaption>
      {[30, 60].map((fps) => (
        <div key={fps} className="mt-4 flex items-center gap-4">
          <span className="w-14 flex-shrink-0 font-display font-bold text-foreground">{fps} fps</span>
          <div className="flex flex-1 gap-px" aria-hidden>
            {Array.from({ length: fps }, (_, i) => (
              <span key={i} className={fps === 60 ? 'h-8 flex-1 rounded-[1px] bg-primary' : 'h-8 flex-1 rounded-[1px] bg-primary/50'} />
            ))}
          </div>
        </div>
      ))}
      <ul className="mt-6 space-y-2 border-t border-border pt-5 text-sm">
        {m.kurallar.map(([kosul, sonuc]) => (
          <li key={kosul} className="flex flex-wrap justify-between gap-x-4">
            <span className="text-muted">{kosul}</span>
            <span className="font-semibold text-foreground">→ {sonuc}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function Yakindan({ m }: { m: RedwallCutArayuz['yakindan'] }) {
  const satirlar: { ad: string; metin: string; gorsel: ReactNode }[] = [
    {
      ...m.gruplama,
      gorsel: (
        <div className="space-y-6">
          <GruplamaSemasi m={m.gruplama} />
          <Goruntu ad="gruplama" aciklama={m.gruplama.goruntu} boy={1351} />
        </div>
      ),
    },
    { ...m.intro, gorsel: <Goruntu ad="intro" aciklama={m.intro.goruntu} boy={922} /> },
    { ...m.sosyal, gorsel: <SosyalSemasi m={m.sosyal} /> },
    { ...m.fps, gorsel: <FpsSemasi m={m.fps} /> },
  ];
  return (
    <div className="mt-24">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{m.ust}</p>
      <h3 className="mt-3 font-display text-2xl font-bold text-foreground sm:text-3xl">{m.baslik}</h3>
      <p className="mt-3 max-w-3xl leading-relaxed text-muted">{m.giris}</p>
      <ul className="mt-12 space-y-16">
        {satirlar.map((s) => (
          <li key={s.ad} className="grid items-center gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
            <div>
              <h4 className="font-display text-xl font-bold text-foreground">{s.ad}</h4>
              <div className="mt-3 space-y-3 leading-relaxed text-muted">
                {s.metin.split('\n').map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
            {s.gorsel}
          </li>
        ))}
      </ul>
    </div>
  );
}
