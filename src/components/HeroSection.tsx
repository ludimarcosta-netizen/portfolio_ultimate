'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SOLUCOES } from '@/data/solucoes';
import { useInView } from '@/hooks/useInView';
import ScaledScreen from '@/components/screens/ScaledScreen';
import { TramitaDashboard } from '@/components/screens/tramita';
import { DoeLeitor } from '@/components/screens/doe';
import { ProgressaoPrazos } from '@/components/screens/progressao';
import { TurmasPainel } from '@/components/screens/turmas';
import { MemoriasLeitor } from '@/components/screens/memorias';

const ROTATE_MS = 6000;
const TITLE = 'Tecnologia que transforma ideias em soluções.';

interface PreviewItem {
  slug: string;
  name: string;
  meta: string;
  screen: React.ReactNode;
  tone: string;
  tagline: string;
}

const PREVIEW: PreviewItem[] = [
  {
    slug: 'tramita',
    name: 'Tramita',
    meta: 'Processos e protocolo',
    screen: <TramitaDashboard />,
    tone: '#e8b04a',
    tagline: 'Tramitação eletrônica, assinatura com QR Code e portal do cidadão.',
  },
  {
    slug: 'diario-oficial',
    name: 'Diário Oficial',
    meta: 'Atos e publicações',
    screen: <DoeLeitor />,
    tone: '#7aa7d6',
    tagline: 'Diagramação automática, assinatura ICP-Brasil e busca de atos.',
  },
  {
    slug: 'progressao',
    name: 'Progressão Funcional',
    meta: 'RH e prazos',
    screen: <ProgressaoPrazos />,
    tone: '#7fc29b',
    tagline: 'Evolução funcional de servidores, prazos de 120 dias e cálculo da LRF.',
  },
  {
    slug: 'gerenciamento-turmas',
    name: 'Turmas e Frequência',
    meta: 'Esporte e cultura',
    screen: <TurmasPainel />,
    tone: '#d98a8a',
    tagline: 'Diário de classe eletrônico, 215 turmas e chamada pelo celular.',
  },
  {
    slug: 'memorias-chapadao',
    name: 'Memórias',
    meta: 'Acervo histórico',
    screen: <MemoriasLeitor />,
    tone: '#b49be0',
    tagline: 'Acervo digital de pioneiros, crônicas e fotografias da cidade.',
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);
  const { ref: previewRef, inView } = useInView<HTMLDivElement>(false, 0.3);
  const current = PREVIEW[active];
  const playing = inView && !hovering;

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % PREVIEW.length), ROTATE_MS);
    return () => window.clearTimeout(t);
  }, [active, playing]);

  return (
    <section className="relative isolate overflow-hidden">
      <div className="hero-grid -z-10" />

      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pb-16 pt-16 text-center sm:px-8 md:pt-24">
        <p
          className="hero-line mb-8 inline-flex items-center gap-3 rounded-full border border-line bg-surface/70 py-1.5 pl-1.5 pr-4 text-[13px] text-muted"
          style={{ '--i': 0 } as React.CSSProperties}
        >
          <span className="whitespace-nowrap rounded-full bg-ink px-2.5 py-0.5 text-[11px] font-medium text-bg">Em produção</span>
          <span className="whitespace-nowrap"><span className="hidden sm:inline">Sistemas rodando </span>em prefeituras e autarquias</span>
        </p>

        <h1 className="display text-[clamp(2.75rem,8.4vw,6.25rem)]" aria-label={TITLE}>
          {TITLE.split(' ').map((w, i) => (
            <span key={i} aria-hidden="true">
              <span className="word" style={{ '--w': i } as React.CSSProperties}>
                {w}
              </span>{' '}
            </span>
          ))}
        </h1>

        <p
          className="lead hero-line mt-7 max-w-2xl"
          style={{ '--i': 5 } as React.CSSProperties}
        >
          A Ultimate desenvolve e opera sistemas de tramitação, atos oficiais, RH e atendimento ao cidadão.
          Código próprio, banco próprio e a sua equipe no controle.
        </p>

        <div
          className="hero-line mt-10 flex flex-col items-center gap-3 sm:flex-row"
          style={{ '--i': 6 } as React.CSSProperties}
        >
          <Link href="/solucoes" className="btn-primary">
            Ver as soluções
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contato" className="btn-secondary">
            Falar com a Ultimate
          </Link>
        </div>
      </div>

      {/* Prévia interativa */}
      <div
        className="hero-line mx-auto max-w-6xl px-5 pb-24 sm:px-8"
        style={{ '--i': 8 } as React.CSSProperties}
      >
        <div
          ref={previewRef}
          onPointerEnter={() => setHovering(true)}
          onPointerLeave={() => setHovering(false)}
          className="scroll-settle overflow-hidden rounded-[20px] border border-line bg-frame shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3d]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3d]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3d]" />
            <span className="ml-3 truncate text-xs text-muted">Ultimate · {current.name}</span>
            <span className="ml-auto flex items-center gap-2 text-xs text-muted">
              <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#7fc29b]" />
              Em produção
            </span>
          </div>

          <div className="grid md:grid-cols-[260px_1fr]">
            <div
              role="tablist"
              aria-label="Sistemas"
              className="flex gap-1 overflow-x-auto border-b border-line bg-bg p-2 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:p-3"
            >
              {PREVIEW.map((item, i) => {
                const on = i === active;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    onClick={() => setActive(i)}
                    className={`relative flex shrink-0 items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-left transition-colors md:w-full ${
                      on ? 'bg-surface-2' : 'hover:bg-white/[0.04]'
                    }`}
                  >
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-sm font-semibold text-[#141414]"
                      style={{ background: item.tone }}
                    >
                      {item.name[0]}
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{item.name}</span>
                      <span className="hidden truncate text-xs text-muted md:block">{item.meta}</span>
                    </span>
                    {on && (
                      <span
                        key={`p-${active}`}
                        className={`tab-progress absolute inset-x-3 bottom-1 h-px bg-ink/40 ${playing ? '' : 'paused'}`}
                        style={{ '--dur': `${ROTATE_MS}ms` } as React.CSSProperties}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="min-w-0">
              <div className="relative">
                {PREVIEW.map((item, i) => (
                  <div
                    key={item.slug}
                    aria-hidden={i !== active}
                    className={`transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      i === 0 ? 'relative' : 'absolute inset-0'
                    } ${i === active ? 'opacity-100' : 'pointer-events-none scale-[0.985] opacity-0'}`}
                  >
                    <ScaledScreen label={`Tela do sistema ${item.name}`}>{item.screen}</ScaledScreen>
                  </div>
                ))}
              </div>
              <div className="flex flex-col gap-3 border-t border-line p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
                <p key={current.slug} className="msg-in max-w-md text-sm leading-snug text-ink/90">
                  {current.tagline}
                </p>
                <Link
                  href={`/solucoes/${current.slug}`}
                  className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-ink px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-white sm:self-auto"
                >
                  Conhecer o {current.name}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Faixa com os nomes dos sistemas */}
      <div className="marquee relative overflow-hidden border-y border-line py-5" aria-hidden="true">
        <div className="marquee-track flex gap-12 text-lg font-medium tracking-tight text-muted">
          {[...SOLUCOES, ...SOLUCOES].map((s, i) => (
            <span key={`${s.id}-${i}`} className="whitespace-nowrap">
              {s.nome.replace(/\s*\(.*\)/, '')}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
