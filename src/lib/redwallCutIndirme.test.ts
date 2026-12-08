import { afterEach, describe, expect, it, vi } from 'vitest';
import { enYeniSurum, indirmeler, indirmeleriOku, platformuBul } from './redwallCutIndirme';

const adres = (p: string) => `https://apilicense.redwall.tr/api/products/redwall-cut/download/${p}`;

describe('platformuBul', () => {
  it('masaüstü tarayıcıdan platformu tanır', () => {
    expect(platformuBul('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131 Safari/537.36')).toBe('windows');
    expect(platformuBul('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18 Safari/605.1.15')).toBe('macos');
    expect(platformuBul('Mozilla/5.0 (X11; Linux x86_64; rv:133.0) Gecko/20100101 Firefox/133.0')).toBe('linux');
  });

  it('telefon ve tablette platform seçmez: program masaüstünde çalışır', () => {
    expect(platformuBul('Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 Chrome/131 Mobile Safari/537.36')).toBeNull();
    expect(platformuBul('Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148')).toBeNull();
    expect(platformuBul('Mozilla/5.0 (iPad; CPU OS 18_1 like Mac OS X) AppleWebKit/605.1.15')).toBeNull();
    expect(platformuBul('')).toBeNull();
  });
});

describe('indirmeleriOku', () => {
  it('her platformun sürümünü, kalıcı adresini ve biçimlerini okur', () => {
    const liste = indirmeleriOku({
      platforms: {
        windows: { version: '0.1.5', url: adres('windows'), formats: ['exe'] },
        linux: { version: '0.1.4', url: adres('linux'), formats: ['tar', 'deb', 'rpm', 'arch'] },
      },
    });
    expect(liste).toEqual({
      windows: { surum: '0.1.5', adres: adres('windows'), bicimler: ['exe'] },
      linux: { surum: '0.1.4', adres: adres('linux'), bicimler: ['tar', 'deb', 'rpm', 'arch'] },
    });
    expect(enYeniSurum(liste!)).toBe('0.1.5');
    expect(enYeniSurum({ windows: { surum: '0.1.9', adres: '', bicimler: [] }, macos: { surum: '0.1.10', adres: '', bicimler: [] } })).toBe('0.1.10');
  });

  it('adresi yanıttan almaz, kendisi kurar', () => {
    // Yayındaki sunucu adresini "http://" ile bildiriyordu; başka bir adres yazsa da bağlantı değişmez.
    const liste = indirmeleriOku({
      platforms: {
        windows: { version: '0.1.2', url: 'http://apilicense.redwall.tr/api/products/redwall-cut/download/windows', formats: ['exe'] },
        macos: { version: '0.1.2', url: 'https://kotu.example/kurulum.dmg', formats: ['dmg'] },
      },
    });
    expect(liste?.windows?.adres).toBe(adres('windows'));
    expect(liste?.macos?.adres).toBe(adres('macos'));
  });

  it('beklenmeyen yanıtı ve ön sürümü göstermez', () => {
    expect(indirmeleriOku(null)).toBeNull();
    expect(indirmeleriOku({ error: 'not_found' })).toBeNull();
    expect(
      indirmeleriOku({
        platforms: {
          macos: { version: '0.1.5-beta.2', formats: ['dmg'] },
          linux: { version: '0.1.4', formats: ['deb', '../x', 7] },
          amiga: { version: '1.0.0', formats: ['adf'] },
        },
      }),
    ).toEqual({ linux: { surum: '0.1.4', adres: adres('linux'), bicimler: ['deb'] } });
  });
});

describe('indirmeler', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('her istekte sunucuya sorar: yeni sürüm çıkınca düğmedeki numara eski kalmaz', async () => {
    const yanit = (surum: string) => ({ ok: true, json: async () => ({ platforms: { windows: { version: surum, formats: ['exe'] } } }) });
    const getir = vi.fn().mockResolvedValueOnce(yanit('0.1.3')).mockResolvedValueOnce(yanit('0.1.4'));
    vi.stubGlobal('fetch', getir);
    expect((await indirmeler())?.windows?.surum).toBe('0.1.3');
    expect((await indirmeler())?.windows?.surum).toBe('0.1.4');
    for (const [, secenek] of getir.mock.calls) {
      expect(secenek.cache).toBe('no-store');
      expect(secenek.next).toBeUndefined(); // süreli önbellek ilk ziyaretçiye eski yanıtı verir
    }
  });

  it('sunucuya ulaşılamazsa null döner', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('ağ yok')));
    expect(await indirmeler()).toBeNull();
  });
});
