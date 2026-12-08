import { describe, expect, it } from 'vitest';
import { enYeniSurum, indirmeleriOku, platformuBul } from './redwallCutIndirme';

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

  it('beklenmeyen yanıtı ve başka adrese giden kaydı göstermez', () => {
    expect(indirmeleriOku(null)).toBeNull();
    expect(indirmeleriOku({ error: 'not_found' })).toBeNull();
    expect(
      indirmeleriOku({
        platforms: {
          windows: { version: '0.1.5', url: 'https://kotu.example/kurulum.exe', formats: ['exe'] },
          macos: { version: '0.1.5-beta.2', url: adres('macos'), formats: ['dmg'] },
          linux: { version: '0.1.4', url: adres('linux'), formats: ['deb', '../x', 7] },
        },
      }),
    ).toEqual({ linux: { surum: '0.1.4', adres: adres('linux'), bicimler: ['deb'] } });
  });
});
