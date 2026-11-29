import { MigrateUpArgs, MigrateDownArgs } from '@payloadcms/db-postgres'
import { REDWALL_CUT_SLUG } from '../data/redwall-cut'
import { redwallCutUrununuYaz } from '../payload/redwallCutUrunu'
import { REDWALL_CUT_KART_V1, REDWALL_CUT_LANDING_V1 } from './veri/redwall-cut-v1'

// Veri migration'ı: Redwall Cut ürün kaydını ilk içeriğiyle (v1) ekler (kart + landing).
// Kayıt varsa dokunmaz; içerik sonrasında /admin'den yönetilir.
// v1 içeriği dondurulmuştur: bu migration her veritabanında aynı şeyi yazmalı. Güncel içeriğe
// geçiş 20261129_200000_redwall_cut_landing_v2'dedir.
export async function up({ payload, req }: MigrateUpArgs): Promise<void> {
  await redwallCutUrununuYaz(payload, req, { kart: REDWALL_CUT_KART_V1, landing: REDWALL_CUT_LANDING_V1 })
}

export async function down({ payload, req }: MigrateDownArgs): Promise<void> {
  await payload.delete({ collection: 'product', where: { slug: { equals: REDWALL_CUT_SLUG } }, req })
}
