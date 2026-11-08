'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { CATEGORIAS, SOLUCOES } from '@/data/solucoes';
import { Search, ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { trackPointer } from '@/components/Spotlight';

const TONES: Record<string, string> = {
  'gestao-publica': '#e8b04a',
  transparencia: '#7aa7d6',
  educacao: '#7fc29b',
  'esporte-cultura': '#d98a8a',
  cidadao: '#b49be0',
  'processos-eleitorais': '#e0946a',
  juridico: '#8fb7b0',
};

export default function SolutionsCatalogSection() {
  const [category, setCategory] = useState<string>('todas');
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SOLUCOES.filter((s) => {
      const okCat = category === 'todas' || s.categoria === category;
      const okQuery =
        q === '' ||
        s.nome.toLowerCase().includes(q) ||
        s.tagline.toLowerCase().includes(q) ||
        s.descricaoCurta.toLowerCase().includes(q);
      return okCat && okQuery;
    });
  }, [category, query]);

  return (
    <section id="catalogo" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Catálogo</p>
          <h2 className="h-section mt-5">Toda a equipe de sistemas da Ultimate.</h2>
          <p className="lead mt-5 max-w-xl">
            Cada solução resolve um problema real da gestão pública, com segurança, estabilidade e uso simples.
          </p>
        </Reveal>

        <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="-mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0" role="tablist">
            {CATEGORIAS.map((c) => {
              const on = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setCategory(c.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${
                    on ? 'bg-ink font-medium text-bg' : 'bg-surface text-muted hover:bg-surface-2 hover:text-ink'
                  }`}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <label className="relative block w-full md:w-64">
            <span className="sr-only">Buscar soluções</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              placeholder="Buscar"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-10 w-full rounded-full border border-line bg-surface pl-10 pr-4 text-sm text-ink placeholder:text-muted focus:border-[#4a4a4e] focus:outline-none"
            />
          </label>
        </div>

        {items.length > 0 ? (
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((s) => (
              <Link
                key={s.id}
                href={`/solucoes/${s.slug}`}
                onPointerMove={trackPointer}
                className="spotlight group flex min-h-[260px] flex-col rounded-2xl border border-line bg-surface p-6 transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#3c3c3f] hover:bg-surface-2"
              >
                <div className="flex items-start justify-between">
                  <span
                    className="grid h-11 w-11 place-items-center rounded-xl text-lg font-semibold text-[#141414]"
                    style={{ background: TONES[s.categoria] ?? '#96969b' }}
                  >
                    {s.nome[0]}
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-muted transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                </div>

                <h3 className="mt-6 text-xl font-medium leading-tight tracking-tight">
                  {s.nome.replace(/\s*\(.*\)/, '')}
                </h3>
                <p className="mt-1 text-sm text-muted">{s.categoriaLabel}</p>
                <p className="mt-4 line-clamp-3 text-[15px] leading-relaxed text-muted">{s.descricaoCurta}</p>

                <p className="mt-auto pt-6 text-xs text-muted">
                  <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#7fc29b] align-middle" />
                  {s.badgeStatus}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-line bg-surface px-6 py-16 text-center">
            <p className="text-muted">Nenhuma solução encontrada.</p>
            <button
              type="button"
              onClick={() => {
                setCategory('todas');
                setQuery('');
              }}
              className="btn-secondary mt-5 !h-10 !text-sm"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
