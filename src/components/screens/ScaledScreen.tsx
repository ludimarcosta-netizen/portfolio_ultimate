'use client';

import React, { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { SCREEN_H, SCREEN_W } from './primitives';

/** Renderiza uma tela em 1280x800 e escala para a largura do contêiner, como um print nítido. */
export default function ScaledScreen({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / SCREEN_W);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role="img"
      aria-label={label}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: `${SCREEN_W} / ${SCREEN_H}` }}
    >
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 origin-top-left select-none transition-opacity duration-300"
        style={{ width: SCREEN_W, height: SCREEN_H, transform: `scale(${scale})`, opacity: scale ? 1 : 0 }}
      >
        {children}
      </div>
    </div>
  );
}
