// Şema: landing'e yeni bölüm türleri (ölçüm, karşılaştırma, kartlar, sorular) ve paket tablosuna "Deneme" sütunu.
// 2026-11-29'da yazıldı; adı bilerek 20261125_212914'ün hemen arkasına sıralanır: Payload migration'ları dosya
// adına göre koşar ve 20261126_090000 (veri) güncel şemayla sorgu yaptığı için bu sütunlar ondan önce var olmalı.
import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "product_landing_bolumler" ALTER COLUMN "tur" SET DATA TYPE text;
  DROP TYPE "public"."enum_product_landing_bolumler_tur";
  CREATE TYPE "public"."enum_product_landing_bolumler_tur" AS ENUM('olcum', 'karsilastirma', 'adimlar', 'ozellikler', 'teslim', 'kartlar', 'paketler', 'platformlar', 'gizlilik', 'sorular', 'kapanis', 'sure');
  ALTER TABLE "product_landing_bolumler" ALTER COLUMN "tur" SET DATA TYPE "public"."enum_product_landing_bolumler_tur" USING "tur"::"public"."enum_product_landing_bolumler_tur";
  ALTER TABLE "product_landing_paket_satirlari_locales" ADD COLUMN "deneme" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "product_landing_bolumler" ALTER COLUMN "tur" SET DATA TYPE text;
  DROP TYPE "public"."enum_product_landing_bolumler_tur";
  CREATE TYPE "public"."enum_product_landing_bolumler_tur" AS ENUM('adimlar', 'sure', 'teslim', 'ozellikler', 'paketler', 'platformlar', 'gizlilik', 'kapanis');
  ALTER TABLE "product_landing_bolumler" ALTER COLUMN "tur" SET DATA TYPE "public"."enum_product_landing_bolumler_tur" USING "tur"::"public"."enum_product_landing_bolumler_tur";
  ALTER TABLE "product_landing_paket_satirlari_locales" DROP COLUMN "deneme";`)
}
