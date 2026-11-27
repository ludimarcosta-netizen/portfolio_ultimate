'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PRODUCT_SCREENS } from '@/data/product-screens';
import { CATEGORIAS, SOLUCOES } from '@/data/solucoes';
import { Search, ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { trackPointer } from '@/components/Spotlight';

function searchable(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
}

export default function SolutionsCatalogSection({ presentation = 'gallery' }: { presentation?: 'gallery' | 'index' }) {
  const isIndex = presentation === 'index';
  const [category, setCategory] = useState<string>('todas');
  const [query, setQuery] = useState('');

  const items = useMemo(() => {
    const q = searchable(query.trim());
    return SOLUCOES.filter((s) => {
      const okCat = category === 'todas' || s.categoria === category;
      const okQuery = [s.nome, s.tagline, s.descricaoCurta].some((value) => searchable(value).includes(q));
      return okCat && okQuery;
    });
  }, [category, query]);

  return (
    <section id="catalogo" className={isIndex ? 'landing-catalog' : 'border-t border-line'}>
      <div className={isIndex ? 'landing-shell landing-section' : 'mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32'}>
        {isIndex ? (
          <header className="landing-section-heading">
            <div>
              <p className="landing-kicker">Catálogo de sistemas</p>
              <h2>Encontre a solução para sua equipe.</h2>
            </div>
            <p>Busque pelo nome do sistema ou filtre pela área de atuação.</p>
          </header>
        ) : (
          <Reveal className="max-w-3xl">
          <h2 className="h-section mt-5">Qual rotina precisa funcionar melhor?</h2>
          <p className="lead mt-5 max-w-xl">
            Do protocolo à publicação, do RH ao atendimento. Encontre o sistema para a sua equipe e veja o que ele faz.
          </p>
          </Reveal>
        )}

        <div className={isIndex ? 'catalog-controls' : 'mt-12 flex flex-col gap-4 md:flex-row md:items-center md:justify-between'}>
          <div className={isIndex ? 'catalog-filters' : '-mx-5 flex gap-1.5 overflow-x-auto px-5 pb-1 md:mx-0 md:flex-wrap md:overflow-visible md:px-0'} role="group" aria-label="Filtrar por área">
            {CATEGORIAS.map((c) => {
              const on = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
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

        <p className="sr-only" role="status">{items.length} {items.length === 1 ? 'solução encontrada' : 'soluções encontradas'}</p>
        {isIndex && items.length > 0 ? (
          <ul className="catalog-index">
            {items.map((s) => (
              <li key={s.id}>
                <Link href={`/solucoes/${s.slug}`} className="catalog-entry">
                  <span className="catalog-category">{s.categoriaLabel}</span>
                  <span className="catalog-name">{s.nome.replace(/\s*\(.*\)/, '')}</span>
                  <span className="catalog-tagline">{s.tagline}</span>
                  <ArrowUpRight size={19} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        ) : items.length > 0 ? (
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-2">
            {items.map((s) => (
              <Link
                key={s.id}
                href={`/solucoes/${s.slug}`}
                onPointerMove={trackPointer}
                className="spotlight group flex min-h-[260px] flex-col rounded-2xl border border-line bg-surface p-0 transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-[#3c3c3f] hover:bg-surface-2"
              >
                {PRODUCT_SCREENS[s.slug]?.[0] && <div className="relative aspect-video overflow-hidden rounded-t-2xl bg-frame">
                  <Image src={PRODUCT_SCREENS[s.slug]![0].src} alt={`${s.slug === 'crm-publico' ? 'Protótipo de' : 'Demonstração personalizada de'} ${s.nome}`} fill sizes="(min-width: 1024px) 560px, (min-width: 640px) 50vw, 100vw" className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]" />
                </div>}
                <div className="flex flex-1 flex-col p-6">
                <div className="flex items-start justify-between">
                  <span className="text-xs text-muted">{PRODUCT_SCREENS[s.slug]?.length} telas · {s.slug === 'crm-publico' ? 'Protótipo' : 'Demonstração personalizada'}</span>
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
                </div>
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
