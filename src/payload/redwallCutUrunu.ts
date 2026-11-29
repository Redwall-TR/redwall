import type { Payload, PayloadRequest } from 'payload'
import { plainToLexical } from '../lib/lexical/plainToLexical'
import { REDWALL_CUT_KART, REDWALL_CUT_LANDING, yerellestir, type Landing } from '../data/redwall-cut'
import type { Product } from '../payload-types'

type Kart = { slug: string; ad: string; sira: number; slogan: Record<'tr' | 'en', string>; aciklama: Record<'tr' | 'en', string> }

export const zengin = (metin: string) => plainToLexical(metin) as NonNullable<Product['aciklama']>

/** İngilizce satırlara, Türkçe yazımda oluşan satır kimliklerini verir (yoksa Payload satırları yeniden yaratır). */
function kimlikle<T extends { id?: string | null }>(en: T[] | null | undefined, tr: { id?: string | null }[] | null | undefined): T[] {
  return (en ?? []).map((satir, i) => ({ ...satir, id: tr?.[i]?.id }))
}

/**
 * Var olan ürün kaydının landing alanını (TR ve EN) ve isteğe bağlı kart metnini baştan yazar.
 * Diziler (bölümler, maddeler, paket satırları) TR yazımında kurulur; EN aynı satır kimlikleriyle yazılır.
 */
export async function landingYaz(
  payload: Payload,
  id: number | string,
  landing: Landing,
  kart?: Pick<Kart, 'slogan' | 'aciklama'>,
  req?: PayloadRequest,
): Promise<void> {
  const tr = yerellestir(landing, 'tr') as Landing<string>
  const en = yerellestir(landing, 'en') as Landing<string>
  const kartVeri = (dil: 'tr' | 'en') => (kart ? { slogan: kart.slogan[dil], aciklama: zengin(kart.aciklama[dil]) } : {})

  const yazilan = await payload.update({ collection: 'product', id, locale: 'tr', data: { ...kartVeri('tr'), landing: tr }, req })
  const t = yazilan.landing
  await payload.update({
    collection: 'product',
    id,
    locale: 'en',
    data: {
      ...kartVeri('en'),
      landing: {
        ...en,
        bolumler: kimlikle(en.bolumler, t?.bolumler).map((b, i) => ({ ...b, maddeler: kimlikle(b.maddeler, t?.bolumler?.[i]?.maddeler) })),
        paketSatirlari: kimlikle(en.paketSatirlari, t?.paketSatirlari),
      },
    },
    req,
  })
}

/**
 * Redwall Cut ürün kaydını verilen içerikle oluşturur (kart + landing, TR ve EN).
 * Kayıt zaten varsa dokunmaz: yönetim panelinde yapılan düzenlemeler ezilmez.
 * Migration içinden çağrılırken `req` verilmelidir (yoksa transaction ile deadlock olur).
 */
export async function redwallCutUrununuYaz(
  payload: Payload,
  req?: PayloadRequest,
  icerik: { kart: Kart; landing: Landing } = { kart: REDWALL_CUT_KART, landing: REDWALL_CUT_LANDING },
): Promise<boolean> {
  const { kart, landing } = icerik
  const mevcut = await payload.find({ collection: 'product', where: { slug: { equals: kart.slug } }, limit: 1, req })
  if (mevcut.totalDocs > 0) return false

  const doc = await payload.create({
    collection: 'product',
    locale: 'tr',
    data: { slug: kart.slug, ad: kart.ad, yayinda: true, sira: kart.sira, slogan: kart.slogan.tr, aciklama: zengin(kart.aciklama.tr) },
    req,
  })
  await landingYaz(payload, doc.id, landing, kart, req)
  return true
}
