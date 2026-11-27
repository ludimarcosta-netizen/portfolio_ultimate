'use client';

import Image from 'next/image';
import { useId, useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import type { ProductScreen } from '@/data/product-screens';

export default function ScreenCarousel({ product, slides, showAllScenes = false }: { product: string; slides: ProductScreen[]; showAllScenes?: boolean }) {
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const slide = slides[active];
  const zoom = slides[expanded];
  if (!slide) return null;
  const enlarge = (index: number) => { setExpanded(index); dialog.current?.showModal(); };

  return (
    <div>
      <div className="overflow-hidden rounded-xl bg-frame">
        <div className="flex items-center justify-between gap-3 px-4 py-2">
          <span className="truncate text-sm text-muted">{product} · {slide.label}</span>
          <button type="button" onClick={() => enlarge(active)} className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm hover:text-accent">
            <Maximize2 className="h-4 w-4" /> Ampliar tela
          </button>
        </div>
        <div id={id} className="relative overflow-hidden bg-surface" style={{ aspectRatio: `${slide.width} / ${slide.height}` }}>
          <Image key={slide.src} src={slide.src} alt={`${product}: ${slide.label}. ${slide.kind === 'prototype' ? 'Protótipo com respostas simuladas' : 'Captura da aplicação original'}.`}
            fill sizes="(min-width: 1024px) 1200px, 100vw" className="object-contain" />
        </div>
      </div>
      <div className="mt-4 flex gap-3 overflow-x-auto pb-3" role="group" aria-label={`Telas do ${product}`}>
        {slides.map((item, i) => (
          <button key={item.label} type="button" aria-pressed={active === i} aria-controls={id} onClick={() => setActive(i)}
            className={`w-40 shrink-0 overflow-hidden rounded-lg border text-left text-sm transition-colors ${active === i ? 'border-accent bg-surface text-ink' : 'border-line text-muted hover:text-ink'}`}>
            <span className="relative block aspect-[16/9] overflow-hidden bg-frame"><Image src={item.src} alt="" fill sizes="160px" className="object-cover object-top" /></span>
            <span className="block px-3 py-3"><span className="mr-2 text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>{item.label}</span>
          </button>
        ))}
      </div>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink" aria-live="polite">{slide.caption}</p>
      <p className="mt-2 text-xs leading-relaxed text-muted">{slide.source}</p>
      {showAllScenes && <div className="mt-16 space-y-14">
        {slides.slice(1).map((item, index) => <figure key={item.src} className="grid items-start gap-5 lg:grid-cols-[1fr_260px]">
          <button type="button" onClick={() => enlarge(index + 1)} aria-label={`Ampliar tela: ${item.label}`} className="group relative block w-full overflow-hidden rounded-xl border border-line bg-frame text-left">
            <Image src={item.src} alt={`${product}: ${item.label}`} width={item.width} height={item.height} sizes="(min-width: 1024px) 920px, 100vw" className="h-auto w-full" />
            <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-md bg-bg px-3 py-2 text-xs text-ink"><Maximize2 className="h-3 w-3" /> Ampliar tela</span>
          </button>
          <figcaption className="lg:pt-4"><span className="text-sm text-accent">{String(index + 2).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span><h3 className="mt-2 text-xl font-medium">{item.label}</h3><p className="mt-3 text-sm leading-relaxed text-muted">{item.caption}</p></figcaption>
        </figure>)}
      </div>}
      <dialog ref={dialog} aria-label={`Tela ampliada de ${product}`} className="m-auto max-h-[95vh] w-[96vw] max-w-[1440px] overflow-auto rounded-xl border border-line bg-bg p-4 text-ink backdrop:bg-black/80">
        <div className="sticky top-0 z-10 mb-3 flex items-center justify-between gap-4 bg-bg py-2">
          <p>{product} · {zoom.label}</p>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Fechar tela ampliada" className="grid min-h-11 min-w-11 place-items-center"><X className="h-5 w-5" /></button>
        </div>
        <div className="overflow-x-auto"><Image src={zoom.src} alt={`${product}: ${zoom.label}. Imagem completa da interface demonstrativa.`}
          width={zoom.width} height={zoom.height} sizes="96vw" className="h-auto w-full min-w-[780px]" /></div>
        <p className="mt-3 text-sm text-muted">{zoom.caption}</p><p className="mt-2 text-xs text-muted">{zoom.source}</p>
      </dialog>
    </div>
  );
}
