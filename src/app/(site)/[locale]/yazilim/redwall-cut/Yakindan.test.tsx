import { existsSync } from 'node:fs';
import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';

import { REDWALL_CUT_ARAYUZ } from '@/data/redwall-cut';
import { Yakindan } from './Yakindan';

afterEach(cleanup);

describe('Yakindan', () => {
  it.each(['tr', 'en'] as const)('dört özelliği başlığı, şeması ve ekran görüntüsüyle anlatır (%s)', (dil) => {
    const m = REDWALL_CUT_ARAYUZ[dil].yakindan;
    render(<Yakindan m={m} />);
    for (const ad of [m.gruplama.ad, m.intro.ad, m.sosyal.ad, m.fps.ad]) {
      expect(screen.getByRole('heading', { level: 4, name: ad })).toBeInTheDocument();
    }
    for (const sema of [m.gruplama.sema, m.sosyal.sema, m.fps.sema]) {
      expect(screen.getByLabelText(sema)).toBeInTheDocument();
    }
    // Açık ve koyu tema için birer kopya
    expect(screen.getAllByAltText(m.gruplama.goruntu)).toHaveLength(2);
    expect(screen.getAllByAltText(m.intro.goruntu)).toHaveLength(2);
  });

  it('sosyal medya biçimlerini programın ürettiği ölçü ve süre sınırıyla gösterir', () => {
    render(<Yakindan m={REDWALL_CUT_ARAYUZ.tr.yakindan} />);
    for (const yazi of ['1080×1920', 'en çok 90 sn', '1080×1350', 'en çok 60 sn', '1920×1080', 'en çok 140 sn']) {
      expect(screen.getByText(yazi)).toBeInTheDocument();
    }
  });

  it('gösterdiği ekran görüntüleri depoda vardır', () => {
    for (const ad of ['gruplama', 'intro']) {
      for (const tema of ['light', 'dark']) {
        expect(existsSync(`public/images/redwall-cut/yakindan/${ad}-${tema}.jpg`)).toBe(true);
      }
    }
  });
});
