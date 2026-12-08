/**
 * Redwall Cut kurulum dosyaları: lisans sunucusu her platformun en yeni kararlı sürümünü ve o dosyaya
 * yönlendiren kalıcı adresi verir. Yeni sürüm çıkınca adres değişmez, yenisini gösterir; siteye dokunmak gerekmez.
 */
export const PLATFORMLAR = ['windows', 'macos', 'linux'] as const;
export type Platform = (typeof PLATFORMLAR)[number];
export type Indirme = { surum: string; adres: string; bicimler: string[] };
export type Indirmeler = Partial<Record<Platform, Indirme>>;

const SUNUCU = 'https://apilicense.redwall.tr';
export const INDIRME_KAYNAGI = `${SUNUCU}/api/products/redwall-cut/downloads`;
/** Platformun kalıcı indirme adresi: her zaman en yeni kararlı kurulum dosyasına yönlendirir. */
export const indirmeAdresi = (p: Platform) => `${SUNUCU}/api/products/redwall-cut/download/${p}`;

/**
 * Sunucunun yanıtından sürümü ve biçimleri okur. Adres yanıttan alınmaz, burada kurulur: sunucu kendi adresini
 * vekil sunucunun arkasında "http://" ile bildiriyordu ve kutu bu yüzden hiç görünmüyordu (yayında görüldü).
 */
export function indirmeleriOku(veri: unknown): Indirmeler | null {
  const platformlar = (veri as { platforms?: unknown } | null)?.platforms;
  if (!platformlar || typeof platformlar !== 'object') return null;
  const sonuc: Indirmeler = {};
  for (const p of PLATFORMLAR) {
    const k = (platformlar as Record<string, { version?: unknown; formats?: unknown }>)[p];
    if (!k || typeof k.version !== 'string' || !/^\d+\.\d+\.\d+$/.test(k.version)) continue;
    const bicimler = Array.isArray(k.formats) ? k.formats.filter((b): b is string => typeof b === 'string' && /^[a-z]+$/.test(b)) : [];
    sonuc[p] = { surum: k.version, adres: indirmeAdresi(p), bicimler };
  }
  return Object.keys(sonuc).length ? sonuc : null;
}

/**
 * Sunucuya ulaşılamazsa null: sayfa indirme düğmesi göstermez, adres uydurulmaz.
 *
 * Yanıt önbelleğe alınmaz. Süreli önbellekte Next.js süre dolduktan sonraki ilk ziyaretçiye yine eski yanıtı
 * verir ve arkada yeniler; az ziyaret alan sayfada yeni sürüm çıktıktan sonra düğmede eski numara görünüyordu,
 * oysa bağlantı yeni dosyayı indiriyordu.
 */
export async function indirmeler(): Promise<Indirmeler | null> {
  try {
    const yanit = await fetch(INDIRME_KAYNAGI, { cache: 'no-store', signal: AbortSignal.timeout(2500) });
    return yanit.ok ? indirmeleriOku(await yanit.json()) : null;
  } catch {
    return null;
  }
}

/** Ziyaretçinin bilgisayarı; telefon, tablet ya da tanınmayan aygıtta null (program masaüstünde çalışır). */
export function platformuBul(userAgent: string): Platform | null {
  const ua = userAgent.toLowerCase();
  if (/android|iphone|ipad|ipod|mobile/.test(ua)) return null;
  if (ua.includes('windows')) return 'windows';
  if (ua.includes('mac os x') || ua.includes('macintosh')) return 'macos';
  if (ua.includes('linux') || ua.includes('x11')) return 'linux';
  return null;
}

/** En yüksek sürüm numarası (yapısal veri için tek bir sürüm gerekir). */
export function enYeniSurum(liste: Indirmeler): string {
  const sayilar = (s: string) => s.split('.').map(Number);
  return Object.values(liste)
    .map((i) => i.surum)
    .sort((a, b) => {
      const [x, y] = [sayilar(a), sayilar(b)];
      return y[0] - x[0] || y[1] - x[1] || y[2] - x[2];
    })[0];
}
