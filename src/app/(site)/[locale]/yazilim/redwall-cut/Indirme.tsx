'use client';

import { useSyncExternalStore } from 'react';

import { PLATFORMLAR, platformuBul, type Indirmeler, type Platform } from '@/lib/redwallCutIndirme';

/** İstemci bileşenine sunucudan geçer: yalnızca düz yazı taşır, fonksiyon taşıyamaz. */
export type IndirmeMetinleri = {
  baslik: string;
  /** "{platform} için indir · {surum}" kalıbı */
  indir: string;
  digerleri: string;
  hepsi: string;
  macNotu: string;
  platform: Record<Platform, string>;
  bicim: Record<string, string>;
};

const abonelikYok = () => () => {}; // tarayıcı bilgisi sayfa açıkken değişmez

/**
 * Ziyaretçinin bilgisayarını tanır ve o platformun kurulum dosyasını öne çıkarır; diğerleri altında durur.
 * Bağlantılar lisans sunucusunun kalıcı adresleridir: her zaman en yeni kararlı dosyaya yönlendirir.
 * Platform tanınmazsa (telefon, tablet) ya da betik çalışmazsa bütün platformlar eşit listelenir.
 */
export function Indirme({ liste, m }: { liste: Indirmeler; m: IndirmeMetinleri }) {
  // Tarayıcı bilgisi yalnızca istemcide vardır; sunucudaki ilk çizim platformsuzdur (hydration uyuşur).
  const benim = useSyncExternalStore<Platform | null>(abonelikYok, () => platformuBul(navigator.userAgent), () => null);

  const indir = (p: Platform) => m.indir.replace('{platform}', m.platform[p]).replace('{surum}', liste[p]!.surum);

  const one = benim && liste[benim] ? benim : null;
  const kalan = PLATFORMLAR.filter((p) => p !== one && liste[p]);

  /** Linux'ta paket biçimi seçilir; öteki platformlarda tek dosya vardır. */
  const baglantilar = (p: Platform) => {
    const { adres, bicimler } = liste[p]!;
    return bicimler.length > 1
      ? bicimler.map((b) => ({ ad: m.bicim[b] ?? b, href: `${adres}?format=${b}` }))
      : [{ ad: '', href: adres }];
  };

  return (
    <div className="mt-8 max-w-3xl rounded-lg border border-border bg-surface p-6" data-testid="indirme">
      <h3 className="font-display text-lg font-bold text-foreground">{m.baslik}</h3>
      {one && (
        <div className="mt-4">
          <div className="flex flex-wrap gap-3">
            {baglantilar(one).map((b, i) => (
              <a
                key={b.href}
                href={b.href}
                className={
                  i === 0
                    ? 'inline-flex items-center justify-center rounded-lg bg-primary px-6 py-3 font-semibold text-white transition-colors hover:opacity-90'
                    : 'inline-flex items-center justify-center rounded-lg border border-border px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary'
                }
              >
                {i === 0 ? indir(one) + (b.ad ? ` (${b.ad})` : '') : b.ad}
              </a>
            ))}
          </div>
          {one === 'macos' && <p className="mt-3 text-sm text-muted">{m.macNotu}</p>}
        </div>
      )}
      {kalan.length > 0 && (
        <div className="mt-5">
          <p className="text-sm font-semibold text-muted">{one ? m.digerleri : m.hepsi}</p>
          <ul className="mt-2 space-y-1 text-sm">
            {kalan.map((p) => (
              <li key={p} className="flex flex-wrap items-baseline gap-x-3">
                <span className="text-foreground">
                  {m.platform[p]} {liste[p]!.surum}
                </span>
                {baglantilar(p).map((b) => (
                  <a key={b.href} href={b.href} className="font-semibold text-primary hover:underline">
                    {b.ad || indir(p)}
                  </a>
                ))}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
