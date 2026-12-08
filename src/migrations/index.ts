import * as migration_20260628_152258_initial from './20260628_152258_initial';
import * as migration_20260628_153136_media from './20260628_153136_media';
import * as migration_20260628_153642_collections1 from './20260628_153642_collections1';
import * as migration_20260628_154834_service_iskolu_unique from './20260628_154834_service_iskolu_unique';
import * as migration_20260628_155709_collections2 from './20260628_155709_collections2';
import * as migration_20260629_095057_richpage_kunye from './20260629_095057_richpage_kunye';
import * as migration_20260629_101844_product_yayinda from './20260629_101844_product_yayinda';
import * as migration_20260629_150619_kurumsal_koleksiyonlar from './20260629_150619_kurumsal_koleksiyonlar';
import * as migration_20260629_161326_form_gonderimi from './20260629_161326_form_gonderimi';
import * as migration_20260629_175116_form_gonderimi_kvkk from './20260629_175116_form_gonderimi_kvkk';
import * as migration_20260629_183442_form_gonderimi_kvkk_alanlar from './20260629_183442_form_gonderimi_kvkk_alanlar';
import * as migration_20260630_194401_referans_slug_project_referans from './20260630_194401_referans_slug_project_referans';
import * as migration_20260701_181840_referans_gorus_richtext from './20260701_181840_referans_gorus_richtext';
import * as migration_20260701_190945_faq_cevap_richtext from './20260701_190945_faq_cevap_richtext';
import * as migration_20260701_192053_product_richtext from './20260701_192053_product_richtext';
import * as migration_20260701_193609_service_richtext from './20260701_193609_service_richtext';
import * as migration_20260701_210926_sitesettings_marka from './20260701_210926_sitesettings_marka';
import * as migration_20260702_194453_page_richtext from './20260702_194453_page_richtext';
import * as migration_20260704_194830_form_rate_limit from './20260704_194830_form_rate_limit';
import * as migration_20261125_212914_product_landing from './20261125_212914_product_landing';
import * as migration_20261125_212915_product_landing_v2 from './20261125_212915_product_landing_v2';
import * as migration_20261126_090000_product_redwall_cut from './20261126_090000_product_redwall_cut';
import * as migration_20261126_100000_yazilim_metinleri_redwall_cut from './20261126_100000_yazilim_metinleri_redwall_cut';
import * as migration_20261129_200000_redwall_cut_landing_v2 from './20261129_200000_redwall_cut_landing_v2';
import * as migration_20261208_120000_redwall_cut_landing_v3 from './20261208_120000_redwall_cut_landing_v3';

export const migrations = [
  {
    up: migration_20260628_152258_initial.up,
    down: migration_20260628_152258_initial.down,
    name: '20260628_152258_initial',
  },
  {
    up: migration_20260628_153136_media.up,
    down: migration_20260628_153136_media.down,
    name: '20260628_153136_media',
  },
  {
    up: migration_20260628_153642_collections1.up,
    down: migration_20260628_153642_collections1.down,
    name: '20260628_153642_collections1',
  },
  {
    up: migration_20260628_154834_service_iskolu_unique.up,
    down: migration_20260628_154834_service_iskolu_unique.down,
    name: '20260628_154834_service_iskolu_unique',
  },
  {
    up: migration_20260628_155709_collections2.up,
    down: migration_20260628_155709_collections2.down,
    name: '20260628_155709_collections2',
  },
  {
    up: migration_20260629_095057_richpage_kunye.up,
    down: migration_20260629_095057_richpage_kunye.down,
    name: '20260629_095057_richpage_kunye',
  },
  {
    up: migration_20260629_101844_product_yayinda.up,
    down: migration_20260629_101844_product_yayinda.down,
    name: '20260629_101844_product_yayinda',
  },
  {
    up: migration_20260629_150619_kurumsal_koleksiyonlar.up,
    down: migration_20260629_150619_kurumsal_koleksiyonlar.down,
    name: '20260629_150619_kurumsal_koleksiyonlar',
  },
  {
    up: migration_20260629_161326_form_gonderimi.up,
    down: migration_20260629_161326_form_gonderimi.down,
    name: '20260629_161326_form_gonderimi',
  },
  {
    up: migration_20260629_175116_form_gonderimi_kvkk.up,
    down: migration_20260629_175116_form_gonderimi_kvkk.down,
    name: '20260629_175116_form_gonderimi_kvkk',
  },
  {
    up: migration_20260629_183442_form_gonderimi_kvkk_alanlar.up,
    down: migration_20260629_183442_form_gonderimi_kvkk_alanlar.down,
    name: '20260629_183442_form_gonderimi_kvkk_alanlar',
  },
  {
    up: migration_20260630_194401_referans_slug_project_referans.up,
    down: migration_20260630_194401_referans_slug_project_referans.down,
    name: '20260630_194401_referans_slug_project_referans',
  },
  {
    up: migration_20260701_181840_referans_gorus_richtext.up,
    down: migration_20260701_181840_referans_gorus_richtext.down,
    name: '20260701_181840_referans_gorus_richtext',
  },
  {
    up: migration_20260701_190945_faq_cevap_richtext.up,
    down: migration_20260701_190945_faq_cevap_richtext.down,
    name: '20260701_190945_faq_cevap_richtext',
  },
  {
    up: migration_20260701_192053_product_richtext.up,
    down: migration_20260701_192053_product_richtext.down,
    name: '20260701_192053_product_richtext',
  },
  {
    up: migration_20260701_193609_service_richtext.up,
    down: migration_20260701_193609_service_richtext.down,
    name: '20260701_193609_service_richtext',
  },
  {
    up: migration_20260701_210926_sitesettings_marka.up,
    down: migration_20260701_210926_sitesettings_marka.down,
    name: '20260701_210926_sitesettings_marka',
  },
  {
    up: migration_20260702_194453_page_richtext.up,
    down: migration_20260702_194453_page_richtext.down,
    name: '20260702_194453_page_richtext',
  },
  {
    up: migration_20260704_194830_form_rate_limit.up,
    down: migration_20260704_194830_form_rate_limit.down,
    name: '20260704_194830_form_rate_limit',
  },
  {
    up: migration_20261125_212914_product_landing.up,
    down: migration_20261125_212914_product_landing.down,
    name: '20261125_212914_product_landing',
  },
  {
    up: migration_20261125_212915_product_landing_v2.up,
    down: migration_20261125_212915_product_landing_v2.down,
    name: '20261125_212915_product_landing_v2',
  },
  {
    up: migration_20261126_090000_product_redwall_cut.up,
    down: migration_20261126_090000_product_redwall_cut.down,
    name: '20261126_090000_product_redwall_cut',
  },
  {
    up: migration_20261126_100000_yazilim_metinleri_redwall_cut.up,
    down: migration_20261126_100000_yazilim_metinleri_redwall_cut.down,
    name: '20261126_100000_yazilim_metinleri_redwall_cut',
  },
  {
    up: migration_20261129_200000_redwall_cut_landing_v2.up,
    down: migration_20261129_200000_redwall_cut_landing_v2.down,
    name: '20261129_200000_redwall_cut_landing_v2',
  },
  {
    up: migration_20261208_120000_redwall_cut_landing_v3.up,
    down: migration_20261208_120000_redwall_cut_landing_v3.down,
    name: '20261208_120000_redwall_cut_landing_v3',
  },
];
