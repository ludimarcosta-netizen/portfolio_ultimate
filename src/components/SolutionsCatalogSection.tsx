'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CATEGORIAS, SOLUCOES, Solucao } from '@/data/solucoes';
import { Search, ArrowRight, Layers, ExternalLink, Cpu, CheckCircle } from 'lucide-react';

export default function SolutionsCatalogSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredSolucoes = useMemo(() => {
    return SOLUCOES.filter((item) => {
      const matchesCategory =
        selectedCategory === 'todas' || item.categoria === selectedCategory;
      const matchesSearch =
        searchQuery.trim() === '' ||
        item.nome.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.descricaoCurta.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="catalogo" className="relative py-24 border-t border-white/[0.08] bg-[#080a0d]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Cabeçalho da Seção */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-white/[0.04] border border-white/[0.08] text-blue-400 mb-3">
            <Layers className="w-3.5 h-3.5" />
            <span>Portfólio de Produtos</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Soluções digitais desenvolvidas com excelência.
          </h2>
          <p className="mt-4 text-base text-slate-300">
            Navegue pelo ecossistema de sistemas e plataformas da Ultimate. Cada solução foi projetada para resolver problemas reais com segurança, estabilidade e usabilidade.
          </p>
        </div>

        {/* Barra de Filtros e Busca */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10">
          {/* Abas de Categorias */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {CATEGORIAS.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
                    isSelected
                      ? 'bg-blue-600/20 border-blue-500/50 text-white font-semibold shadow-sm'
                      : 'bg-white/[0.02] border-white/[0.06] text-slate-400 hover:text-white hover:bg-white/[0.05]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Campo de Busca */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Buscar por nome ou recurso..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/[0.08] rounded-lg pl-9 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Grade de Soluções Estilo OpenBot Teammate Cards */}
        {filteredSolucoes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSolucoes.map((solucao) => (
              <div
                key={solucao.id}
                className="glass-card rounded-2xl p-6 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Efeito sutil de gradiente hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="relative z-10 space-y-4">
                  {/* Topo do Card: Categoria e Badge de Status */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono font-medium text-blue-400 uppercase tracking-wider">
                      {solucao.categoriaLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.04] border border-white/[0.08] text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      {solucao.badgeStatus}
                    </span>
                  </div>

                  {/* Nome e Tagline */}
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-blue-300 transition-colors flex items-center gap-2">
                      <span>{solucao.nome}</span>
                    </h3>
                    <p className="text-xs text-slate-400 font-medium mt-1 leading-snug">
                      {solucao.tagline}
                    </p>
                  </div>

                  {/* Resumo */}
                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {solucao.descricaoCurta}
                  </p>

                  {/* Métricas / Pílulas de Destaque */}
                  {solucao.metricas && solucao.metricas.length > 0 && (
                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-white/[0.05]">
                      {solucao.metricas.slice(0, 2).map((m, idx) => (
                        <div key={idx} className="p-2 rounded-lg bg-white/[0.02] border border-white/[0.04]">
                          <div className="text-[10px] font-mono text-slate-400 uppercase">{m.label}</div>
                          <div className="text-xs font-bold text-white mt-0.5">{m.valor}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Rodapé do Card */}
                <div className="relative z-10 pt-5 mt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <div className="text-[11px] font-mono text-slate-400 truncate max-w-[170px]">
                    {solucao.stack.frontend.split(',')[0]}
                  </div>

                  <Link
                    href={`/solucoes/${solucao.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors group/btn"
                  >
                    <span>Conhecer Solução</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 p-8 rounded-2xl glass-card">
            <p className="text-slate-400 text-sm">
              Nenhuma solução encontrada para o filtro selecionado.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('todas');
                setSearchQuery('');
              }}
              className="mt-4 btn-secondary text-xs"
            >
              Limpar filtros
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
