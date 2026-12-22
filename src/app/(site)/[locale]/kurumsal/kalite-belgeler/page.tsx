import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';

import { isLocale } from '@/lib/locales';
import { buildMetadata } from '@/lib/metadata';
import PageContent from '@/components/sections/PageContent';

// ── Metadata ──────────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isTr = !isLocale(locale) || locale === 'tr';
  const loc = isTr ? ('tr' as const) : ('en' as const);

  const baslik = isTr ? 'Kalite Yaklaşımı ve Uyguladığımız Standartlar' : 'Quality Approach and Standards We Apply';
  const aciklama = isTr
    ? 'Redwall kalite yaklaşımı ve yangın güvenliği projelerinde uyguladığımız ulusal ve uluslararası standartlar hakkında bilgi edinin.'
    : 'Learn about Redwall\'s quality approach and the national and international standards we apply in fire-safety projects.';

  return buildMetadata({ baslik, aciklama, locale: loc, path: '/kurumsal/kalite-belgeler' });
}

// ── Static params ─────────────────────────────────────────────────────────────

export function generateStaticParams() {
  return [{ locale: 'tr' }, { locale: 'en' }];
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function KaliteBelgelerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  setRequestLocale(locale);

  return <PageContent slug="kalite-belgeler" locale={locale} />;
}
