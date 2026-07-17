'use client';

import { useEffect } from 'react';

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let raf = 0;
    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let ticking = false;

    const lerp = (a: number, b: number, n: number) => (1 - n) * a + n * b;

    const tick = () => {
      currentY = lerp(currentY, targetY, 0.07);
      if (Math.abs(currentY - targetY) < 0.1) {
        currentY = targetY;
        ticking = false;
        return;
      }
      window.scrollTo(0, currentY);
      raf = requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      targetY += e.deltaY;
      targetY = Math.max(0, Math.min(targetY, document.body.scrollHeight - window.innerHeight));
      if (!ticking) {
        ticking = true;
        raf = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('wheel', onWheel);
      cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
