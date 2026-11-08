'use client';

import React, { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import ScaledScreen from './ScaledScreen';
import { useInView } from '@/hooks/useInView';

export interface ScreenSlide {
  label: string;
  caption: string;
  node: ReactNode;
}

const ROTATE_MS = 5500;

/** Janela com várias telas do sistema, trocando sozinha, com abas e barra de progresso. */
export default function ScreenCarousel({ product, slides }: { product: string; slides: ScreenSlide[] }) {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const { ref, inView } = useInView<HTMLDivElement>(false, 0.35);
  const playing = inView && !hovering && slides.length > 1;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % slides.length), ROTATE_MS);
    return () => window.clearTimeout(t);
  }, [active, playing, slides.length]);

  return (
    <div ref={ref} onPointerEnter={() => setHovering(true)} onPointerLeave={() => setHovering(false)}>
      <div className="overflow-hidden rounded-[18px] border border-line bg-frame shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
        <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3d]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3d]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3d]" />
          <span className="ml-3 truncate text-xs text-muted">
            {product} · {slides[active].label}
          </span>
        </div>
        <div className="relative">
          {slides.map((s, i) => (
            <div
              key={s.label}
              aria-hidden={i !== active}
              className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                i === 0 ? 'relative' : 'absolute inset-0'
              } ${i === active ? 'opacity-100' : 'pointer-events-none scale-[0.985] opacity-0'}`}
            >
              <ScaledScreen label={`${product}: ${s.label}`}>{s.node}</ScaledScreen>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-1.5" role="tablist" aria-label={`Telas do ${product}`}>
        {slides.map((s, i) => {
          const on = i === active;
          return (
            <button
              key={s.label}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={`relative overflow-hidden rounded-full px-4 py-2 text-sm transition-colors ${
                on ? 'bg-surface-2 text-ink' : 'text-muted hover:bg-white/[0.04] hover:text-ink'
              }`}
            >
              {s.label}
              {on && (
                <span
                  key={`p-${active}`}
                  className={`tab-progress absolute inset-x-4 bottom-1 h-px bg-ink/50 ${playing ? '' : 'paused'}`}
                  style={{ '--dur': `${ROTATE_MS}ms` } as CSSProperties}
                />
              )}
            </button>
          );
        })}
      </div>
      <p key={slides[active].label} className="msg-in mt-3 max-w-xl text-sm leading-relaxed text-muted">
        {slides[active].caption}
      </p>
    </div>
  );
}
