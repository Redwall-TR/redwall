import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { REDWALL_CUT_KART, REDWALL_CUT_LANDING, REDWALL_CUT_SLUG, yerellestir, type Landing } from '../data/redwall-cut'
import { lexicalToPlainText } from '../lib/lexicalToPlainText'
import { landingYaz } from '../payload/redwallCutUrunu'
import { REDWALL_CUT_KART_V1, REDWALL_CUT_LANDING_V1 } from './veri/redwall-cut-v1'

// Veri migration'ı: Redwall Cut tanıtım sayfasını v1'den (ilk sürüm) v2'ye (bağımsız tanıtım sitesinden
// uyarlanan müşteri dili: karşılaştırma, ekran kayıtlı dört adım, gerçek ölçüm, sorular) taşır.
//
// Panelde yapılan düzenlemeyi ezmemek için: landing yalnızca TR ve EN içeriği hâlâ v1 ile birebir aynıysa
// değişir; kart metni (slogan + açıklama) de yalnızca v1 ile aynıysa. Farklıysa dokunulmaz ve günlüğe yazılır;
// o durumda içerik panelden elle güncellenir (yeni bölüm türleri panelde seçilebilir).
// DİKKAT: payload.* çağrılarına `req` geçilir; yoksa migration transaction'ı ile deadlock olur.

type Dil = 'tr' | 'en'

/** Karşılaştırma için landing'in yalnızca içerik taşıyan alanları (kimlikler ve boşluk farkları atılır). */
export function parmakIzi(landing: Landing<string> | null | undefined): string {
  const m = (v: unknown) => (typeof v === 'string' ? v.trim() : v ?? '')
  return JSON.stringify({
    durum: m(landing?.durum),
    baslik: m(landing?.baslik),
    giris: m(landing?.giris),
    cta: m(landing?.cta),
    sure: [m(landing?.sureHedef), m(landing?.sureEnAz), m(landing?.sureEnCok)],
    bolumler: (landing?.bolumler ?? []).map((b) => [
      b.tur,
      m(b.baslik),
      m(b.giris),
      m(b.not),
      (b.maddeler ?? []).map((x) => [m(x.ad), m(x.etiket), m(x.metin)]),
    ]),
    paket: (landing?.paketSatirlari ?? []).map((p) => [m(p.ozellik), m(p.starter), m(p.studio)]),
  })
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const { docs } = await payload.find({
    collection: 'product',
    where: { slug: { equals: REDWALL_CUT_SLUG } },
    limit: 1,
    depth: 0,
    req,
  })
  if (docs.length === 0) return
  const id = docs[0].id

  const oku = async (dil: Dil) =>
    (await payload.findByID({ collection: 'product', id, locale: dil, fallbackLocale: false, depth: 0, req })) as unknown as {
      slogan?: string | null
      aciklama?: unknown
      landing?: Landing<string> | null
    }
  const mevcut = { tr: await oku('tr'), en: await oku('en') }

  const landingV1mi = (['tr', 'en'] as const).every(
    (dil) => parmakIzi(mevcut[dil].landing) === parmakIzi(yerellestir(REDWALL_CUT_LANDING_V1, dil) as Landing<string>),
  )
  const kartV1mi = (['tr', 'en'] as const).every(
    (dil) =>
      (mevcut[dil].slogan ?? '').trim() === REDWALL_CUT_KART_V1.slogan[dil] &&
      lexicalToPlainText(mevcut[dil].aciklama).trim() === REDWALL_CUT_KART_V1.aciklama[dil],
  )

  if (!landingV1mi) {
    payload.logger.warn(
      'Redwall Cut tanıtım sayfası panelde değiştirilmiş; v2 içeriği yazılmadı. /admin → Ürünler → Redwall Cut üzerinden elle güncelleyin.',
    )
    return
  }

  await landingYaz(payload, id, REDWALL_CUT_LANDING, kartV1mi ? REDWALL_CUT_KART : undefined, req)
  if (!kartV1mi) payload.logger.info('Redwall Cut kart metni panelde değiştirilmiş; dokunulmadı.')
}

// İçerik geçişi: geri dönüş için deploy öncesi alınan veritabanı yedeği kullanılır.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function down(_: MigrateDownArgs): Promise<void> {}
