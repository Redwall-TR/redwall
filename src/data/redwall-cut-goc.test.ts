import { readdirSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';

vi.mock('@/payload/redwallCutUrunu', () => ({ landingYaz: vi.fn() }));

import { REDWALL_CUT_LANDING, yerellestir, type Landing } from './redwall-cut';
import { karar } from '@/migrations/20261208_120000_redwall_cut_landing_v3';
import { REDWALL_CUT_LANDING_V2 } from '@/migrations/veri/redwall-cut-v2';

const iki = (landing: Landing) => ({
  tr: yerellestir(landing, 'tr') as Landing<string>,
  en: yerellestir(landing, 'en') as Landing<string>,
});

describe('Redwall Cut tanıtım içeriği v3', () => {
  it('paneldeki içerik hâlâ v2 ise yenisini yazar, zaten güncelse dokunmaz', () => {
    expect(karar(iki(REDWALL_CUT_LANDING_V2))).toBe('yaz');
    expect(karar(iki(REDWALL_CUT_LANDING))).toBe('guncel');
  });

  it('panelde elle değiştirilmiş içeriği ezmez', () => {
    const elle = iki(REDWALL_CUT_LANDING_V2);
    elle.tr.baslik = 'Panelde yazılmış başlık';
    expect(karar(elle)).toBe('degismis');
    expect(karar({ tr: null, en: null })).toBe('degismis');
  });

  it('güncel içerik kurulum dosyasının sayfadan indiğini ve ölçümün yapıldığı bilgisayarı söyler', () => {
    const tr = JSON.stringify(yerellestir(REDWALL_CUT_LANDING, 'tr'));
    expect(tr).not.toContain('talebinizle birlikte iletilir');
    expect(tr).not.toContain('Mac dizüstü');
    expect(tr.match(/M1 Pro/g)).toHaveLength(3);
    expect(tr).toContain('Nasıl denerim?');
    expect(JSON.stringify(yerellestir(REDWALL_CUT_LANDING_V2, 'tr'))).toContain('talebinizle birlikte iletilir');
  });

  it('güncel içerik programı satışta gösterir: fiyat için teklife yönlendirir, yeni özellikleri anlatır', () => {
    for (const dil of ['tr', 'en'] as const) {
      const metin = JSON.stringify(yerellestir(REDWALL_CUT_LANDING, dil));
      expect(metin).not.toMatch(/pilot|Henüz değil|Not yet|açıklanmadı|not been announced|ölçmedik|not measured/i);
    }
    const tr = yerellestir(REDWALL_CUT_LANDING, 'tr') as Landing<string>;
    expect(tr.cta).toBe('Teklif isteyin');
    const metin = JSON.stringify(tr);
    for (const yazi of ['Nasıl satın alırım?', 'Kendi introlarınız', 'Sosyal medyaya hazır', '60 kareye kadar akıcı', 'Günün çekimleri kendiliğinden ayrılır', 'instagram_reels.mp4']) {
      expect(metin).toContain(yazi);
    }
  });

  // `payload migrate` src/migrations içindeki her dosyayı göç diye yükler; oradaki bir test dosyası yayını düşürür.
  it('göç klasöründe test dosyası yoktur', () => {
    expect(readdirSync('src/migrations').filter((ad) => /\.test\./.test(ad))).toEqual([]);
  });
});
