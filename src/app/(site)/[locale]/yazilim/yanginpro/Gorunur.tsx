'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Sahne ekrana girince bir kez `data-gorunur` ekler; CSS tek seferlik animasyonları o an başlatır. */
export function Gorunur({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [gorunur, setGorunur] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const gozcu = new IntersectionObserver(
      ([g]) => {
        if (g.isIntersecting) {
          setGorunur(true);
          gozcu.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    gozcu.observe(el);
    return () => gozcu.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-gorunur={gorunur || undefined}>
      {children}
    </div>
  );
}
