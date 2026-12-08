import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';

import { REDWALL_CUT_ARAYUZ } from '@/data/redwall-cut';
import { Indirme } from './Indirme';

const adres = (p: string) => `https://apilicense.redwall.tr/api/products/redwall-cut/download/${p}`;
const liste = {
  windows: { surum: '0.1.5', adres: adres('windows'), bicimler: ['exe'] },
  macos: { surum: '0.1.3', adres: adres('macos'), bicimler: ['dmg'] },
  linux: { surum: '0.1.4', adres: adres('linux'), bicimler: ['tar', 'deb', 'rpm', 'arch'] },
};
const m = REDWALL_CUT_ARAYUZ.tr.indirme;
const tarayici = (ua: string) => vi.spyOn(navigator, 'userAgent', 'get').mockReturnValue(ua);

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe('Indirme', () => {
  // Sayfa (sunucu) bu yazıları istemci bileşenine geçirir; içinde fonksiyon olursa Next sayfayı 500 ile düşürür.
  it.each(['tr', 'en'] as const)('yazıları sunucudan istemciye geçebilir: fonksiyon taşımaz (%s)', (dil) => {
    expect(() => structuredClone(REDWALL_CUT_ARAYUZ[dil].indirme)).not.toThrow();
  });

  it('ziyaretçinin platformunu öne çıkarır, diğerlerini altında listeler', () => {
    tarayici('Mozilla/5.0 (Windows NT 10.0; Win64; x64)');
    render(<Indirme liste={liste} m={m} />);
    expect(screen.getByRole('link', { name: 'Windows için indir · 0.1.5' })).toHaveAttribute('href', adres('windows'));
    expect(screen.getByText('Diğer platformlar')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'macOS için indir · 0.1.3' })).toHaveAttribute('href', adres('macos'));
    expect(screen.getByRole('link', { name: '.deb (Debian, Ubuntu)' })).toHaveAttribute('href', `${adres('linux')}?format=deb`);
    expect(screen.queryByText(m.macNotu)).not.toBeInTheDocument();
  });

  it('Linux’ta paket biçimlerini, Mac’te işlemci notunu gösterir', () => {
    tarayici('Mozilla/5.0 (X11; Linux x86_64)');
    render(<Indirme liste={liste} m={m} />);
    expect(screen.getByRole('link', { name: 'Linux için indir · 0.1.4 (.tar.gz)' })).toHaveAttribute('href', `${adres('linux')}?format=tar`);
    expect(screen.getByRole('link', { name: 'Arch Linux' })).toHaveAttribute('href', `${adres('linux')}?format=arch`);
    cleanup();
    tarayici('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)');
    render(<Indirme liste={liste} m={m} />);
    expect(screen.getByText(m.macNotu)).toBeInTheDocument();
  });

  it('telefonda ya da platformun dosyası yokken hepsini eşit listeler', () => {
    tarayici('Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) Mobile/15E148');
    render(<Indirme liste={liste} m={m} />);
    expect(screen.getByText('Bilgisayarınıza uygun olanı seçin')).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(6); // Windows, macOS ve Linux'un dört biçimi
    cleanup();
    tarayici('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)');
    render(<Indirme liste={{ windows: liste.windows }} m={m} />);
    expect(screen.getByText('Bilgisayarınıza uygun olanı seçin')).toBeInTheDocument();
  });
});
