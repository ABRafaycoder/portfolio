'use client';

import { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [dot, setDot] = useState({ x: -100, y: -100 });
  const [ring, setRing] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafDot: number;
    let rafRing: number;
    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setDot({ x: targetX, y: targetY });
      setVisible(true);

      const target = e.target as HTMLElement;
      const isInteractive =
        target.closest('a, button, input, textarea, [role="button"]') !== null;
      setHovering(isInteractive);
    };

    const animateRing = () => {
      ringX += (targetX - ringX) * 0.12;
      ringY += (targetY - ringY) * 0.12;
      setRing({ x: ringX, y: ringY });
      rafRing = requestAnimationFrame(animateRing);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    rafRing = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(rafRing);
    };
  }, []);

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      <div
        className="cursor-dot"
        style={{
          left: `${dot.x}px`,
          top: `${dot.y}px`,
          opacity: visible ? 1 : 0,
          width: hovering ? '0px' : '6px',
          height: hovering ? '0px' : '6px',
        }}
      />
      <div
        className="cursor-ring"
        style={{
          left: `${ring.x}px`,
          top: `${ring.y}px`,
          opacity: visible ? 1 : 0,
          width: hovering ? '56px' : '36px',
          height: hovering ? '56px' : '36px',
          borderColor: hovering ? 'rgba(228, 179, 99, 0.5)' : 'rgba(228, 179, 99, 0.3)',
        }}
      />
    </>
  );
}
