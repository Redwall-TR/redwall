import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import { isLocale, type Locale } from '@/lib/locales';
import { buildMetadata } from '@/lib/metadata';
import { getProduct } from '@/lib/cms/queries';
import { ACCENT } from '@/lib/theme';
import { Section, Cta, Button } from '@/components/ui';
import { ServiceIcon } from '@/components/ui/icons';
import { PageHero } from '@/components/sections/PageHero';
import { SectionHeading, FeatureCard } from '@/components/sections/page-blocks';
import { JsonLd } from '@/components/seo/JsonLd';
import { softwareAppJsonLd, breadcrumbJsonLd, faqPageJsonLd } from '@/lib/jsonLd';
import { AkisInfografik, IkiYonetmelik, KontrolListesi, ZamanCizelgesi } from './Infografikler';
import { METIN } from './metin';

// Ürün kaydı CMS'ten okunur (yayında değilse 404) → Payload headers() okur, statik üretilemez.
// ponytail: sayfa metni kodda (metin.ts); CMS'ten düzenlenmesi gerekirse Redwall Cut'taki landing alanı deseni izlenir.
export const dynamic = 'force-dynamic';

const SLUG = 'yanginpro';
const PATH = `/yazilim/${SLUG}`;
const DEMO = '/yazilim/demo';
const EKRAN = '/images/yanginpro/ekran';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const loc: Locale = isLocale(locale) ? locale : 'tr';
  const t = METIN[loc];
  return buildMetadata({
    baslik: t.meta.baslik,
    aciklama: t.meta.aciklama,
    locale: loc,
    path: PATH,
    gorselUrl: `${process.env.NEXT_PUBLIC_SITE_URL || 'https://redwall.tr'}/images/yanginpro/og.jpg`,
    keywords: t.meta.anahtar,
  });
}

/** Uygulamadan alınmış gerçek ekran görüntüsü, tarayıcı çerçevesinde. */
function Ekran({
  ad,
  alt,
  oncelikli = false,
  sizes = '(min-width: 1024px) 60vw, 100vw',
}: {
  ad: string;
  alt: string;
  oncelikli?: boolean;
  sizes?: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/10">
      <div className="flex items-center gap-1.5 border-b border-border px-3 py-2" aria-hidden>
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-500/70" />
      </div>
      <Image
        src={`${EKRAN}/${ad}.webp`}
        alt={alt}
        width={1600}
        height={1000}
        sizes={sizes}
        priority={oncelikli}
        className="block h-auto w-full"
      />
    </div>
  );
}

function Tik() {
  return (
    <svg className="mt-0.5 h-5 w-5 flex-shrink-0" style={{ color: ACCENT }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

export default async function YanginProPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  // Öteki ürünlerle aynı kural: CMS'te yayında değilse liste, sitemap ve detay birlikte kapanır.
  const urun = (await getProduct(SLUG)) as { ad?: string } | null;
  if (!urun) notFound();

  const t = METIN[locale];
  const ad = urun.ad ?? 'YangınPro';

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://redwall.tr';
  const url = `${SITE_URL}/${locale}${PATH}`;
  const appLd = softwareAppJsonLd({ name: ad, description: t.meta.aciklama, url, category: 'BusinessApplication' });
  const bcLd = breadcrumbJsonLd([
    { name: t.anaSayfa, url: `${SITE_URL}/${locale}` },
    { name: t.yazilim, url: `${SITE_URL}/${locale}/yazilim` },
    { name: ad, url },
  ]);
  const sssLd = faqPageJsonLd(t.sss.maddeler.map((m) => ({ question: m.soru, answer: m.cevap })));

  return (
    <>
      <JsonLd data={appLd} />
      <JsonLd data={bcLd} />
      <JsonLd data={sssLd} />

      <PageHero
        mark={
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-xl font-bold">{ad}</span>
            <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-white/75">{t.hero.durum}</span>
          </div>
        }
        eyebrow={t.hero.ust}
        title={t.hero.baslik}
        description={t.hero.giris}
        accent={ACCENT}
        glyph={<ServiceIcon name="shield-check" className="h-[26rem] w-[26rem]" />}
        actions={
          <>
            <Button href={DEMO}>{t.demoTalep}</Button>
            <a
              href="#nasil-calisir"
              className="font-semibold text-white underline decoration-2 underline-offset-[6px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              style={{ textDecorationColor: ACCENT }}
            >
              {t.hero.ikincil}
            </a>
          </>
        }
        chips={t.hero.cipler}
      />

      {/* Hero altı: gerçek ekran + kısa olgular */}
      <section className="bg-background">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative z-10 -mt-10 sm:-mt-14">
            <Ekran ad="panel" alt={t.ekranlar.panel} oncelikli sizes="(min-width: 1152px) 1104px, 100vw" />
            <p className="mt-3 text-center text-xs text-muted">{t.ekranNotu}</p>
          </div>
          <dl className="grid gap-4 py-14 sm:grid-cols-2 lg:grid-cols-4">
            {t.olgular.map((o) => (
              <div key={o.ad} className="flex flex-col gap-1 border-l-2 pl-4" style={{ borderColor: ACCENT }}>
                <dt className="order-2 text-sm text-muted">{o.metin}</dt>
                <dd className="order-1 font-display text-xl font-bold text-foreground">{o.ad}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Hedef kitle gezinmesi */}
      <nav aria-label={t.kitleNav} className="sticky top-16 z-20 border-y border-border bg-background/85 backdrop-blur">
        <ul className="mx-auto flex max-w-6xl gap-2 overflow-x-auto px-4 py-3 text-sm sm:px-6">
          {t.kitleler.map((k) => (
            <li key={k.id} className="flex-shrink-0">
              <a href={`#${k.id}`} className="inline-flex rounded-full border border-border bg-surface px-4 py-1.5 font-medium text-foreground transition-colors hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
                {k.kisa}
              </a>
            </li>
          ))}
          <li className="flex-shrink-0">
            <a href="#yonetmelikler" className="inline-flex rounded-full px-4 py-1.5 font-medium text-muted hover:text-primary focus-visible:outline-2 focus-visible:outline-primary">
              {t.yonetmelik.kisa}
            </a>
          </li>
        </ul>
      </nav>

      {/* Nasıl çalışır */}
      <Section id="nasil-calisir" className="scroll-mt-32">
        <SectionHeading eyebrow={t.akis.ust} title={t.akis.baslik} description={t.akis.giris} accent={ACCENT} />
        <AkisInfografik m={t.akis.dugumler} />
        <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.akis.adimlar.map((a, k) => (
            <li key={a.baslik} className="flex gap-4">
              <span className="font-display text-3xl font-bold" style={{ color: ACCENT }} aria-hidden>
                {String(k + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="font-semibold text-foreground">{a.baslik}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{a.metin}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {/* Çift yönetmelik */}
      <Section id="yonetmelikler" tone="muted" className="scroll-mt-32">
        <SectionHeading eyebrow={t.yonetmelik.ust} title={t.yonetmelik.baslik} description={t.yonetmelik.giris} accent={ACCENT} />
        <IkiYonetmelik m={t.yonetmelik.karsilastirma} />
        <div className="mt-14">
          <ZamanCizelgesi adimlar={t.yonetmelik.zaman} bugunIndex={2} />
        </div>
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="font-display text-2xl font-bold text-foreground">{t.yonetmelik.raporBaslik}</h3>
            <ul className="mt-5 space-y-3">
              {t.yonetmelik.raporMaddeler.map((m) => (
                <li key={m} className="flex gap-3 text-sm leading-relaxed text-foreground">
                  <Tik />
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <Ekran ad="analiz-sonucu" alt={t.ekranlar.analiz} />
          </div>
        </div>
        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-muted">{t.yonetmelik.dipnot}</p>
      </Section>

      {/* Hedef kitleler */}
      {t.kitleler.map((k, n) => (
        <Section key={k.id} id={k.id} tone={n % 2 === 1 ? 'muted' : 'default'} className="scroll-mt-32">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className={n % 2 === 1 ? 'lg:order-2' : ''}>
              <SectionHeading eyebrow={k.ust} title={k.baslik} description={k.sorun} accent={ACCENT} />
              <ul className="-mt-4 space-y-3">
                {k.faydalar.map((f) => (
                  <li key={f} className="flex gap-3 text-sm leading-relaxed text-foreground">
                    <Tik />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8 rounded-2xl border border-border bg-background p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: ACCENT }}>
                  {t.senaryo}
                </p>
                <ol className="mt-3 space-y-2">
                  {k.senaryo.map((s, j) => (
                    <li key={s} className="flex gap-3 text-sm text-foreground">
                      <span className="inline-flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ backgroundColor: ACCENT }} aria-hidden>
                        {j + 1}
                      </span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              <div className="mt-6">
                <Button href={DEMO} variant="secondary">{k.cta}</Button>
              </div>
            </div>
            <div className={n % 2 === 1 ? 'lg:order-1' : ''}>
              <Ekran ad={k.ekran} alt={k.ekranAlt} />
            </div>
          </div>
        </Section>
      ))}

      {/* Yerinde kontrol */}
      <Section tone="dark">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8" style={{ backgroundColor: ACCENT }} />
              <span className="text-xs font-semibold uppercase tracking-[0.22em]" style={{ color: ACCENT }}>{t.kontrol.ust}</span>
            </div>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">{t.kontrol.baslik}</h2>
            <p className="mt-4 text-white/70">{t.kontrol.giris}</p>
            <ul className="mt-6 space-y-3">
              {t.kontrol.maddeler.map((m) => (
                <li key={m} className="flex gap-3 text-sm text-white/85">
                  <Tik />
                  {m}
                </li>
              ))}
            </ul>
          </div>
          <div className="text-foreground">
            <KontrolListesi maddeler={t.kontrol.liste} baslik={t.kontrol.listeBaslik} locale={locale} />
          </div>
        </div>
      </Section>

      {/* Ekranlar */}
      <Section id="ekranlar" className="scroll-mt-32">
        <SectionHeading eyebrow={t.galeri.ust} title={t.galeri.baslik} description={t.ekranNotu} accent={ACCENT} />
        <div className="grid gap-8 md:grid-cols-2">
          {t.galeri.ogeler.map((g, k) => (
            <figure key={g.ad} className={k === 0 ? 'md:col-span-2' : undefined}>
              <a href={`${EKRAN}/${g.ad}.webp`} target="_blank" rel="noopener" className="block rounded-xl transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                <Ekran ad={g.ad} alt={g.alt} sizes={k === 0 ? '(min-width: 1152px) 1104px, 100vw' : '(min-width: 768px) 50vw, 100vw'} />
              </a>
              <figcaption className="mt-3">
                <span className="font-semibold text-foreground">{g.baslik}</span>
                <span className="text-sm text-muted"> · {g.metin}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Özellikler */}
      <Section tone="muted">
        <SectionHeading eyebrow={t.ozellik.ust} title={t.ozellik.baslik} accent={ACCENT} />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.ozellik.ogeler.map((o) => (
            <FeatureCard key={o.baslik} icon={o.ikon} title={o.baslik} description={o.metin} accent={ACCENT} />
          ))}
        </div>
      </Section>

      {/* Güvenlik & KVKK */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow={t.guven.ust} title={t.guven.baslik} description={t.guven.giris} accent={ACCENT} />
          </div>
          <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
            {t.guven.ogeler.map((g) => (
              <li key={g.baslik} className="rounded-2xl border border-border bg-surface p-5">
                <p className="font-semibold text-foreground">{g.baslik}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{g.metin}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* SSS */}
      <Section tone="muted" id="sorular" className="scroll-mt-32">
        <SectionHeading eyebrow={t.sss.ust} title={t.sss.baslik} accent={ACCENT} />
        <div className="max-w-3xl divide-y divide-border rounded-2xl border border-border bg-background">
          {t.sss.maddeler.map((m) => (
            <details key={m.soru} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-primary">
                {m.soru}
                <span className="text-xl leading-none transition-transform group-open:rotate-45" style={{ color: ACCENT }} aria-hidden>+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{m.cevap}</p>
            </details>
          ))}
        </div>
      </Section>

      <Cta baslik={t.kapanis.baslik} aciklama={t.kapanis.metin} buton={{ etiket: t.demoTalep, href: DEMO }} />
    </>
  );
}
