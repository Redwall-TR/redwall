'use client';

import { useEffect, useRef } from 'react';

/**
 * Programın kendi ekranından alınmış kısa, sessiz kayıt. Açık ve koyu temaya göre iki kopya vardır;
 * yalnızca görünen kopya, ekrana girince oynar ve çıkınca durur. "Hareketi azalt" açıksa hiç oynamaz:
 * kayıt yerine ilk karesi (poster) görünür.
 */
export function EkranKaydi({ ad, aciklama }: { ad: string; aciklama: string }) {
  const kapsayici = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const kok = kapsayici.current;
    if (!kok || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const videolar = Array.from(kok.querySelectorAll('video'));
    const gozcu = new IntersectionObserver(
      (girdiler) => {
        for (const g of girdiler) {
          const v = g.target as HTMLVideoElement;
          if (g.isIntersecting) v.play().catch(() => {});
          else v.pause();
        }
      },
      { threshold: 0.4 },
    );
    videolar.forEach((v) => gozcu.observe(v));
    return () => gozcu.disconnect();
  }, []);

  const kaynak = (tema: 'light' | 'dark') => `/images/redwall-cut/ekran/${ad}-${tema}`;
  const ortak = {
    muted: true,
    loop: true,
    playsInline: true,
    preload: 'none' as const,
    width: 1600,
    height: 1012,
    'aria-label': aciklama,
  };

  return (
    <div ref={kapsayici} className="overflow-hidden rounded-xl border border-border bg-surface shadow-xl">
      <video {...ortak} poster={`${kaynak('light')}.jpg`} className="block h-auto w-full dark:hidden">
        <source src={`${kaynak('light')}.mp4`} type="video/mp4" />
      </video>
      <video {...ortak} poster={`${kaynak('dark')}.jpg`} className="hidden h-auto w-full dark:block">
        <source src={`${kaynak('dark')}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}
