import type { CSSProperties } from 'react';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import { isLocale, pick, type Locale } from '@/lib/locales';
import { buildMetadata } from '@/lib/metadata';
import { getProduct } from '@/lib/cms/queries';
import { lexicalToPlainText } from '@/lib/lexicalToPlainText';
import { ACCENT } from '@/lib/theme';
import { cn } from '@/lib/utils';
import { Section, Cta, Button, Badge, Accordion } from '@/components/ui';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeading, FeatureCard } from '@/components/sections/page-blocks';
import { JsonLd } from '@/components/seo/JsonLd';
import { softwareAppJsonLd, breadcrumbJsonLd, faqPageJsonLd } from '@/lib/jsonLd';
import {
  REDWALL_CUT_ARAYUZ,
  REDWALL_CUT_KART,
  REDWALL_CUT_LANDING,
  REDWALL_CUT_LOGO,
  REDWALL_CUT_SLUG,
  paketHucresi,
  ekranlar,
  yerellestir,
  type BolumTuru,
  type Landing,
  type RedwallCutArayuz,
} from '@/data/redwall-cut';
import { EkranKaydi } from './EkranKaydi';
import { Indirme } from './Indirme';
import { Yakindan } from './Yakindan';
import { enYeniSurum, indirmeler, type Indirmeler } from '@/lib/redwallCutIndirme';

// Ürün kaydı CMS'ten okunur (yayında değilse 404) → Payload headers() okur, statik üretilemez.
export const dynamic = 'force-dynamic';

const PATH = `/yazilim/${REDWALL_CUT_SLUG}`;
const DEMO = '/yazilim/demo';

type Bolum = NonNullable<Landing<string>['bolumler']>[number];
type Madde = NonNullable<Bolum['maddeler']>[number];

/** Menüden ve bağlantılardan gelinen bölümlerin sabit adresleri. */
const CAPA: Partial<Record<BolumTuru, string>> = {
  adimlar: 'nasil-calisir',
  teslim: 'teslim',
  paketler: 'paketler',
  gizlilik: 'gizlilik',
  sorular: 'sorular',
};

// ── Veri ──────────────────────────────────────────────────────────────────────

/** CMS kaydı + tek dile indirilmiş landing. Landing CMS'te boşsa koddaki başlangıç içeriği gösterilir. */
async function urunuOku(locale: Locale) {
  const urun = (await getProduct(REDWALL_CUT_SLUG)) as {
    ad?: string;
    slogan?: Record<Locale, string>;
    aciklama?: Record<Locale, unknown>;
    landing?: Landing | null;
  } | null;
  if (!urun) return null;
  const dolu = urun.landing?.baslik || urun.landing?.bolumler?.length;
  return {
    ad: urun.ad ?? REDWALL_CUT_KART.ad,
    slogan: pick(urun.slogan, locale) ?? REDWALL_CUT_KART.slogan[locale],
    aciklama: lexicalToPlainText(pick(urun.aciklama, locale)) || REDWALL_CUT_KART.aciklama[locale],
    landing: yerellestir(dolu ? urun.landing : REDWALL_CUT_LANDING, locale) as Landing<string>,
  };
}

/**
 * En yeni kararlı sürüm, lisans sunucusundan (programın kendi güncelleme denetimiyle aynı adres).
 * Ulaşılamazsa ya da yanıt beklenen biçimde değilse sayfa sürüm göstermez; numara uydurulmaz.
 */
async function kararliSurum(): Promise<string | null> {
  try {
    const yanit = await fetch(
      'https://apilicense.redwall.tr/api/versions/latest?current_version=0.0.0&product=redwall-cut&channel=stable',
      { cache: 'no-store', signal: AbortSignal.timeout(2500) },
    );
    if (!yanit.ok) return null;
    const veri = (await yanit.json()) as { latest?: unknown; is_prerelease?: unknown };
    const s = typeof veri.latest === 'string' ? veri.latest : '';
    return veri.is_prerelease === false && /^\d+\.\d+\.\d+$/.test(s) ? s : null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = isLocale(locale) ? locale : 'tr';
  const urun = await urunuOku(loc);
  return buildMetadata({
    baslik: `${urun?.ad ?? REDWALL_CUT_KART.ad}: ${urun?.slogan ?? REDWALL_CUT_KART.slogan[loc]}`,
    aciklama: urun?.aciklama ?? REDWALL_CUT_KART.aciklama[loc],
    locale: loc,
    path: PATH,
  });
}

// ── Küçük yapı taşları ────────────────────────────────────────────────────────

/** CMS metin alanında satır sonuyla ayrılmış kısımlar ayrı paragraf olur. */
function Paragraflar({ metin, className }: { metin?: string | null; className?: string }) {
  const parcalar = (metin ?? '').split(/\n+/).map((p) => p.trim()).filter(Boolean);
  return (
    <>
      {parcalar.map((p, i) => (
        <p key={i} className={cn(i > 0 && 'mt-3', className)}>
          {p}
        </p>
      ))}
    </>
  );
}

function Isaret({ deger, a }: { deger: boolean | string; a: RedwallCutArayuz }) {
  if (typeof deger === 'string') return <span className="text-sm text-foreground">{deger}</span>;
  return deger ? (
    <>
      <svg
        className="mx-auto h-5 w-5"
        style={{ color: ACCENT }}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
      <span className="sr-only">{a.var}</span>
    </>
  ) : (
    <>
      <span className="text-muted" aria-hidden>
        –
      </span>
      <span className="sr-only">{a.yok}</span>
    </>
  );
}

/** Aynı `etiket`i taşıyan ardışık maddeleri gruplar (özellikler bölümü). */
function grupla(maddeler: Madde[]) {
  const gruplar: { ad: string; maddeler: Madde[] }[] = [];
  for (const m of maddeler) {
    const ad = m.etiket ?? '';
    const son = gruplar[gruplar.length - 1];
    if (son && son.ad === ad) son.maddeler.push(m);
    else gruplar.push({ ad, maddeler: [m] });
  }
  return gruplar;
}

// ── Bölümler: CMS'teki `tur` görünümü seçer ───────────────────────────────────

function BolumIcerigi({
  b,
  landing,
  surum,
  indirme,
  a,
  locale,
}: {
  b: Bolum;
  landing: Landing<string>;
  surum: string | null;
  indirme: Indirmeler | null;
  a: RedwallCutArayuz;
  locale: Locale;
}) {
  const maddeler = b.maddeler ?? [];
  const baslik = (
    <SectionHeading eyebrow={a.ust[b.tur]} title={b.baslik ?? ''} description={b.giris ?? undefined} accent={ACCENT} />
  );

  switch (b.tur) {
    case 'olcum':
      return (
        <>
          {baslik}
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {maddeler.map((m, i) => (
              <div key={i} className="flex flex-col gap-2 rounded-lg border border-border bg-surface p-6">
                <dt className="order-2 text-sm text-muted">{m.metin}</dt>
                <dd className="order-1 font-display text-3xl font-bold text-primary">{m.ad}</dd>
              </div>
            ))}
          </dl>
          {b.not && <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">{b.not}</p>}
        </>
      );

    case 'karsilastirma':
      return (
        <>
          {baslik}
          <div className="grid gap-6 md:grid-cols-2">
            {[
              { ad: a.bugun, liste: maddeler.map((m) => m.ad), vurgu: false },
              { ad: a.cutIle, liste: maddeler.map((m) => m.metin), vurgu: true },
            ].map((sutun) => (
              <div
                key={sutun.ad}
                className={cn('rounded-2xl border bg-surface p-7', sutun.vurgu ? 'border-primary/40' : 'border-border')}
              >
                <h3
                  className={cn('font-display text-lg font-bold', sutun.vurgu ? 'text-primary' : 'text-muted')}
                >
                  {sutun.ad}
                </h3>
                <ol className="mt-5 space-y-4">
                  {sutun.liste.map((satir, i) => (
                    <li key={i} className="flex gap-4">
                      <span
                        className={cn(
                          'mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full font-display text-xs font-bold',
                          sutun.vurgu ? 'bg-primary/10 text-primary' : 'bg-background text-muted',
                        )}
                        aria-hidden
                      >
                        {i + 1}
                      </span>
                      <span className={cn('leading-relaxed', sutun.vurgu ? 'text-foreground' : 'text-muted')}>
                        {satir}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </>
      );

    case 'adimlar':
      return (
        <>
          {baslik}
          <ol className="space-y-16">
            {maddeler.map((m, i) => {
              const ekran = ekranlar(locale)[i];
              return (
                <li key={i} className="grid items-center gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
                  <div>
                    <div className="flex items-center gap-4">
                      <span
                        className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full border-2 bg-background font-display text-sm font-bold"
                        style={{ borderColor: ACCENT, color: ACCENT } as CSSProperties}
                        aria-hidden
                      >
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      {m.etiket && (
                        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-muted">{m.etiket}</span>
                      )}
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-bold text-foreground">{m.ad}</h3>
                    <div className="mt-3 leading-relaxed text-muted">
                      <Paragraflar metin={m.metin} />
                    </div>
                  </div>
                  {ekran && <EkranKaydi ad={ekran.ad} aciklama={ekran.aciklama} />}
                </li>
              );
            })}
          </ol>
        </>
      );

    case 'ozellikler':
      return (
        <>
          {baslik}
          <div className="space-y-12">
            {grupla(maddeler).map((g, gi) => (
              <div key={gi}>
                {g.ad && <h3 className="mb-5 font-display text-xl font-bold text-foreground">{g.ad}</h3>}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {g.maddeler.map((m, i) => (
                    <FeatureCard key={i} title={m.ad ?? ''} description={m.metin} accent={ACCENT} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <Yakindan m={a.yakindan} />
        </>
      );

    case 'teslim':
      return (
        <>
          {baslik}
          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            {b.not && (
              <div className="border-b border-border bg-background px-6 py-3 font-mono text-sm text-muted">{b.not}</div>
            )}
            <ul className="divide-y divide-border">
              {maddeler.map((m, i) => (
                <li key={i} className="grid gap-x-6 gap-y-1 px-6 py-4 sm:grid-cols-[14rem_1fr]">
                  <span className="font-mono text-sm font-semibold text-foreground">{m.ad}</span>
                  <span className="text-sm leading-relaxed text-muted">
                    {m.metin}
                    {m.etiket && (
                      <span className="ml-2 align-middle">
                        <Badge>{m.etiket}</Badge>
                      </span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </>
      );

    case 'kartlar':
    case 'gizlilik':
    case 'platformlar':
      return (
        <>
          {baslik}
          <div className={cn('grid gap-6 sm:grid-cols-2', b.tur !== 'gizlilik' && 'lg:grid-cols-3')}>
            {maddeler.map((m, i) => (
              <FeatureCard
                key={i}
                title={m.ad ?? ''}
                accent={ACCENT}
                description={
                  <>
                    {m.metin}
                    {m.etiket && (
                      <span className="mt-3 block">
                        <Badge>{m.etiket}</Badge>
                      </span>
                    )}
                  </>
                }
              />
            ))}
          </div>
          {(b.not || (b.tur === 'platformlar' && surum && !indirme)) && (
            <div className="mt-8 max-w-3xl space-y-2 text-sm leading-relaxed text-muted">
              {b.not && <p>{b.not}</p>}
              {/* İndirme kutusu her platformun sürümünü kendisi gösterir; yalnızca o yokken tek satır sürüm yazılır. */}
              {b.tur === 'platformlar' && surum && !indirme && <p className="font-semibold text-foreground">{a.surum(surum)}</p>}
            </div>
          )}
          {b.tur === 'platformlar' && indirme && <Indirme liste={indirme} m={a.indirme} />}
        </>
      );

    case 'paketler': {
      const satirlar = landing.paketSatirlari ?? [];
      const denemeVar = satirlar.some((s) => s.deneme);
      return (
        <>
          {baslik}
          {satirlar.length > 0 && (
            // Telefonda: her satır başlık + üç küçük sütun (tablo dar ekrana sığmaz).
            <div className="sm:hidden">
            {denemeVar && (
              <p className="mb-3 text-sm text-muted">
                <strong className="text-foreground">{a.paket.deneme}:</strong> {a.paket.denemeAlt}
              </p>
            )}
            <ul className="divide-y divide-border rounded-2xl border border-border bg-surface">
              {satirlar.map((s, i) => (
                <li key={i} className="px-5 py-4">
                  <div className="text-sm font-semibold text-foreground">{s.ozellik}</div>
                  <dl className={cn('mt-3 grid gap-2 text-center', denemeVar ? 'grid-cols-3' : 'grid-cols-2')}>
                    {[
                      ...(denemeVar ? [{ ad: a.paket.deneme, deger: s.deneme }] : []),
                      { ad: 'Starter', deger: s.starter },
                      { ad: 'Studio', deger: s.studio },
                    ].map((h) => (
                      <div key={h.ad} className="relative rounded-lg bg-background px-2 py-2">
                        <dt className={cn('text-xs font-semibold', h.ad === 'Studio' ? 'text-primary' : 'text-muted')}>
                          {h.ad}
                        </dt>
                        <dd className="mt-1">
                          <Isaret deger={paketHucresi(h.deger)} a={a} />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </li>
              ))}
            </ul>
            </div>
          )}
          {satirlar.length > 0 && (
            // `relative`: hücrelerdeki sr-only yazılar bu kutuya göre konumlansın, yoksa sayfanın dışına taşıp
            // yatay kaydırma açarlar.
            <div className="relative hidden overflow-x-auto rounded-2xl border border-border bg-surface sm:block">
              <table className="w-full min-w-[36rem] border-collapse text-left">
                <thead>
                  <tr className="border-b border-border">
                    <th scope="col" className="px-5 py-4 text-sm font-semibold text-muted">
                      {a.ozellik}
                    </th>
                    {denemeVar && (
                      <th scope="col" className="w-36 px-3 py-4 text-center">
                        <span className="block font-display font-bold text-foreground">{a.paket.deneme}</span>
                        <span className="block text-xs font-normal text-muted">{a.paket.denemeAlt}</span>
                      </th>
                    )}
                    <th scope="col" className="w-36 px-3 py-4 text-center font-display font-bold text-foreground">
                      Starter
                    </th>
                    <th scope="col" className="w-36 px-3 py-4 text-center font-display font-bold text-primary">
                      Studio
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {satirlar.map((s, i) => (
                    <tr key={i}>
                      <th scope="row" className="px-5 py-3.5 text-sm font-normal text-foreground">
                        {s.ozellik}
                      </th>
                      {denemeVar && (
                        <td className="px-3 py-3.5 text-center">
                          <Isaret deger={paketHucresi(s.deneme)} a={a} />
                        </td>
                      )}
                      <td className="px-3 py-3.5 text-center">
                        <Isaret deger={paketHucresi(s.starter)} a={a} />
                      </td>
                      <td className="px-3 py-3.5 text-center">
                        <Isaret deger={paketHucresi(s.studio)} a={a} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {maddeler.length > 0 && (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {maddeler.map((m, i) => (
                <FeatureCard key={i} title={m.ad ?? ''} description={m.metin} accent={ACCENT} />
              ))}
            </div>
          )}
          {/* Fiyat sayfada yazmaz; teklif formuna götürür. */}
          <div className="mt-8">
            <Button href={DEMO}>{landing.cta || a.iletisim}</Button>
          </div>
        </>
      );
    }

    case 'sorular':
      return (
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow={a.ust.sorular} title={b.baslik ?? ''} description={b.giris ?? undefined} accent={ACCENT} />
          <Accordion
            items={maddeler.map((m) => ({ soru: m.ad ?? '', cevap: <Paragraflar metin={m.metin} /> }))}
          />
        </div>
      );

    // 'sure' (eski) ve bilinmeyen türler: başlık + madde listesi
    default:
      return (
        <>
          {baslik}
          <ul className="max-w-3xl space-y-3 text-muted">
            {maddeler.map((m, i) => (
              <li key={i}>
                {m.ad && <strong className="text-foreground">{m.ad} </strong>}
                {m.metin}
              </li>
            ))}
          </ul>
        </>
      );
  }
}

// ── Sayfa ─────────────────────────────────────────────────────────────────────

export default async function RedwallCutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  // Öteki ürünlerle aynı kural: CMS'te yayında değilse liste, sitemap ve detay birlikte kapanır.
  const [urun, indirme] = await Promise.all([urunuOku(locale), indirmeler()]);
  // Sürümler platform başınadır: indirme listesi varsa güncel sürüm oradan okunur; ortak sürüm yalnızca yedektir.
  const surum = indirme ? enYeniSurum(indirme) : await kararliSurum();
  if (!urun) notFound();

  const { ad, landing } = urun;
  const a = REDWALL_CUT_ARAYUZ[locale];
  const bolumler = landing.bolumler ?? [];
  const cta = landing.cta || a.iletisim;
  const icerik = bolumler.filter((b) => b.tur !== 'kapanis');
  const kapanis = bolumler.find((b) => b.tur === 'kapanis');
  const sorular = bolumler.find((b) => b.tur === 'sorular')?.maddeler ?? [];

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://redwall.tr';
  const url = `${SITE_URL}/${locale}${PATH}`;
  const appLd = {
    ...softwareAppJsonLd({ name: ad, description: urun.aciklama, url, category: 'MultimediaApplication' }),
    operatingSystem: 'Windows, macOS, Linux',
    ...(surum ? { softwareVersion: surum } : {}),
  };
  const bcLd = breadcrumbJsonLd([
    { name: a.anaSayfa, url: `${SITE_URL}/${locale}` },
    { name: a.yazilim, url: `${SITE_URL}/${locale}/yazilim` },
    { name: ad, url },
  ]);
  const sssLd =
    sorular.length > 0
      ? faqPageJsonLd(sorular.filter((m) => m.ad && m.metin).map((m) => ({ question: m.ad!, answer: m.metin! })))
      : null;

  return (
    <>
      <JsonLd data={appLd} />
      <JsonLd data={bcLd} />
      {sssLd && <JsonLd data={sssLd} />}

      <PageHero
        mark={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Image src={REDWALL_CUT_LOGO} alt="" width={48} height={48} unoptimized priority />
            <span className="font-display text-xl font-bold">{ad}</span>
            {landing.durum && <span className="text-sm text-white/60">{landing.durum}</span>}
          </div>
        }
        eyebrow={a.ustHero}
        title={landing.baslik || urun.slogan}
        description={landing.giris ?? undefined}
        accent={ACCENT}
        actions={
          <>
            <Button href={DEMO}>{cta}</Button>
            {CAPA.adimlar && bolumler.some((b) => b.tur === 'adimlar') && (
              <a
                href={`#${CAPA.adimlar}`}
                className="font-semibold text-white underline decoration-2 underline-offset-[6px]"
                style={{ textDecorationColor: ACCENT }}
              >
                {a.izleyin}
              </a>
            )}
          </>
        }
      />

      {icerik.map((b, i) => (
        <Section key={i} id={CAPA[b.tur]} tone={i % 2 === 1 ? 'muted' : 'default'} className="scroll-mt-16">
          <BolumIcerigi b={b} landing={landing} surum={surum} indirme={indirme} a={a} locale={locale} />
        </Section>
      ))}

      {kapanis && (
        <Cta baslik={kapanis.baslik ?? ''} aciklama={kapanis.giris ?? undefined} buton={{ etiket: cta, href: DEMO }} />
      )}
    </>
  );
}
