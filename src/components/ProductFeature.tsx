import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { SOLUCOES } from '@/data/solucoes';
import Reveal from '@/components/Reveal';

interface ProductFeatureProps {
  slug: string;
  image: string;
  contain?: boolean;
  flip?: boolean;
  tone: string;
}

export default function ProductFeature({ slug, image, contain, flip, tone }: ProductFeatureProps) {
  const s = SOLUCOES.find((item) => item.slug === slug);
  if (!s) return null;

  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <div className={`lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
          <Reveal>
            <p className="eyebrow flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ background: tone }} />
              {s.categoriaLabel}
            </p>
            <h2 className="h-section mt-5">{s.nome.replace(/\s*\(.*\)/, '')}</h2>
            <p className="lead mt-5">{s.descricaoCurta}</p>
          </Reveal>

          <Reveal index={1}>
            <ul className="mt-9 divide-y divide-line border-y border-line">
              {s.funcionalidades.slice(0, 4).map((f) => (
                <li key={f.titulo} className="py-4">
                  <p className="text-[15px] font-medium tracking-tight">{f.titulo}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted line-clamp-2">{f.descricao}</p>
                </li>
              ))}
            </ul>
            <Link
              href={`/solucoes/${s.slug}`}
              className="group mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium text-ink"
            >
              Conhecer o {s.nome.split(' ')[0]}
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>

        <Reveal index={2} className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
          <div className="parallax overflow-hidden rounded-[20px] border border-line bg-frame">
            <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3d]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3d]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#3a3a3d]" />
              {s.metricas?.[0] && (
                <span className="ml-auto text-xs text-muted">
                  {s.metricas[0].label}: <span className="text-ink">{s.metricas[0].valor}</span>
                </span>
              )}
            </div>
            <div className="relative aspect-[16/10] w-full bg-surface/50">
              <Image
                src={image}
                alt={`Tela do sistema ${s.nome}`}
                fill
                sizes="(min-width: 1024px) 700px, 100vw"
                className={contain ? 'object-contain p-16' : 'object-cover object-top'}
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
