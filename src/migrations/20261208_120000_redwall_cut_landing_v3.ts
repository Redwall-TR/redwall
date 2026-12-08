import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { REDWALL_CUT_LANDING, REDWALL_CUT_SLUG, yerellestir, type Landing } from '../data/redwall-cut'
import { landingYaz } from '../payload/redwallCutUrunu'
import { parmakIzi } from './20261129_200000_redwall_cut_landing_v2'
import { REDWALL_CUT_LANDING_V2 } from './veri/redwall-cut-v2'

// Veri migration'ı: Redwall Cut tanıtım sayfasını v2'den v3'e taşır. v3: kurulum dosyası artık sayfadan iniyor
// ("talebinizle birlikte iletilir" kalktı, "Nasıl denerim?" sorusu eklendi) ve ölçümün yapıldığı bilgisayar
// adıyla yazılıyor (M1 Pro işlemcili MacBook Pro).
// Ayrıca program satışta: "pilot" ve "fiyatlar açıklanmadı" kalktı, fiyat için teklife yönlendiriliyor; gruplama,
// intro kütüphanesi, sosyal medya klipleri ve 60 fps özellik listesine girdi.
//
// Panelde yapılan düzenlemeyi ezmemek için içerik yalnızca TR ve EN hâlâ v2 ile birebir aynıysa değişir.
// DİKKAT: payload.* çağrılarına `req` geçilir; yoksa migration transaction'ı ile deadlock olur.

type Dil = 'tr' | 'en'
const DILLER: Dil[] = ['tr', 'en']

/** Paneldeki içerik için ne yapılır: v2 ise yazılır, zaten v3 ise dokunulmaz, başka bir şeyse elle güncellenir. */
export function karar(mevcut: Record<Dil, Landing<string> | null | undefined>): 'yaz' | 'guncel' | 'degismis' {
  const ayni = (hedef: Landing) => DILLER.every((dil) => parmakIzi(mevcut[dil]) === parmakIzi(yerellestir(hedef, dil) as Landing<string>))
  if (ayni(REDWALL_CUT_LANDING)) return 'guncel' // boş veritabanında v2 migration'ı güncel içeriği yazmıştır
  return ayni(REDWALL_CUT_LANDING_V2) ? 'yaz' : 'degismis'
}

export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  const { docs } = await payload.find({ collection: 'product', where: { slug: { equals: REDWALL_CUT_SLUG } }, limit: 1, depth: 0, req })
  if (docs.length === 0) return
  const id = docs[0].id

  const oku = async (dil: Dil) =>
    ((await payload.findByID({ collection: 'product', id, locale: dil, fallbackLocale: false, depth: 0, req })) as unknown as {
      landing?: Landing<string> | null
    }).landing
  const sonuc = karar({ tr: await oku('tr'), en: await oku('en') })

  if (sonuc === 'degismis') {
    payload.logger.warn(
      'Redwall Cut tanıtım sayfası panelde değiştirilmiş; v3 içeriği yazılmadı. /admin → Ürünler → Redwall Cut üzerinden elle güncelleyin.',
    )
  } else if (sonuc === 'yaz') {
    await landingYaz(payload, id, REDWALL_CUT_LANDING, undefined, req)
  }
}

// İçerik geçişi: geri dönüş için deploy öncesi alınan veritabanı yedeği kullanılır.
// eslint-disable-next-line @typescript-eslint/no-unused-vars
export async function down(_: MigrateDownArgs): Promise<void> {}
