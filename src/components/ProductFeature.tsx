import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { SOLUCOES } from '@/data/solucoes';
import Reveal from '@/components/Reveal';
import ScreenCarousel from '@/components/screens/ScreenCarousel';
import { PRODUCT_SCREENS } from '@/components/screens/catalog';

interface ProductFeatureProps {
  slug: string;
  tone: string;
  index: number;
}

export default function ProductFeature({ slug, tone, index }: ProductFeatureProps) {
  const s = SOLUCOES.find((item) => item.slug === slug);
  const slides = PRODUCT_SCREENS[slug];
  if (!s || !slides) return null;
  const nome = s.nome.replace(/\s*\(.*\)/, '');

  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: tone }} />
              {String(index).padStart(2, '0')} · {s.categoriaLabel}
            </p>
            <h2 className="h-section mt-5">{nome}</h2>
          </Reveal>
          <Reveal index={1} className="lg:col-span-5">
            <p className="lead">{s.descricaoCurta}</p>
          </Reveal>
        </div>

        <Reveal index={2} className="mt-12">
          <div className="scroll-settle">
            <ScreenCarousel product={nome} slides={slides} />
          </div>
        </Reveal>

        {s.metricas && (
          <Reveal className="mt-14">
            <dl className="grid grid-cols-2 border-y border-line md:grid-cols-4">
              {s.metricas.slice(0, 4).map((m, i) => (
                <div key={m.label} className={`py-6 ${i > 0 ? 'md:border-l md:border-line md:pl-6' : ''} ${i % 2 === 1 ? 'border-l border-line pl-6 md:pl-6' : ''} ${i > 1 ? 'border-t border-line md:border-t-0' : ''}`}>
                  <dt className="text-sm text-muted">{m.label}</dt>
                  <dd className="mt-1 text-2xl font-medium tracking-[-0.03em]">{m.valor}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {s.funcionalidades.slice(0, 6).map((f, i) => (
            <Reveal key={f.titulo} index={i % 3}>
              <p className="text-[15px] font-medium tracking-tight">{f.titulo}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{f.descricao}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-wrap items-center gap-3">
          <Link href={`/solucoes/${s.slug}`} className="btn-primary">
            Conhecer o {s.nome.split(' ')[0]}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link href="/contato" className="btn-secondary">
            Pedir demonstração
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
