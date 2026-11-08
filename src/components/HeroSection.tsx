'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ShieldCheck, CheckCircle2, Terminal, FileText, BookOpen, Trophy, Sparkles, Building2 } from 'lucide-react';

interface PreviewTab {
  id: string;
  name: string;
  slug: string;
  url: string;
  image: string;
  tagline: string;
  badge: string;
}

const PREVIEW_TABS: PreviewTab[] = [
  {
    id: 'tramita',
    name: 'Tramita',
    slug: 'tramita',
    url: 'tramita.prefeitura.lan/central/acoes',
    image: '/screenshots/login-bioluminescencia.webp',
    tagline: 'Gestão documental e tramitação de processos 100% eletrônica',
    badge: '101 Serviços Mapeados'
  },
  {
    id: 'doe',
    name: 'Diário Oficial (DOE)',
    slug: 'diario-oficial',
    url: 'doe.prefeitura.lan/edicoes/2026/leitor',
    image: '/screenshots/doe-desktop.png',
    tagline: 'Diagramação automática, assinatura ICP-Brasil e busca de atos',
    badge: 'ICP-Brasil Digital'
  },
  {
    id: 'progressao',
    name: 'Progressão Funcional',
    slug: 'progressao',
    url: 'progressao.prefeitura.lan/processos/120-dias',
    image: '/brand/logo-progressao.webp',
    tagline: 'Evolução funcional de servidores, semáforo de prazos e cálculo LRF',
    badge: 'Semáforo de 120 Dias'
  },
  {
    id: 'esporte',
    name: 'Turmas & Frequência',
    slug: 'gerenciamento-turmas',
    url: 'esporte.prefeitura.lan/turmas/chamada-mobile',
    image: '/screenshots/esporte-cultura-768.png',
    tagline: 'Diário de classe eletrônico, 215 turmas e frequência mobile',
    badge: '2.396 Munícipes'
  },
  {
    id: 'memorias',
    name: 'Memórias Históricas',
    slug: 'memorias-chapadao',
    url: 'memorias.chapadaodoceu.com/acervo',
    image: '/screenshots/memorias-acervo.jpg',
    tagline: 'Acervo histórico digital, pioneiros e preservação cultural',
    badge: 'Crônicas & Fotos'
  }
];

export default function HeroSection() {
  const [activeTab, setActiveTab] = useState<PreviewTab>(PREVIEW_TABS[0]);

  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden bg-grid-tech">
      {/* Luz difusa de fundo (Spotlight estilo OpenBot) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-radial-spotlight pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[300px] bg-blue-600/10 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-1/2 right-1/4 w-[400px] h-[300px] bg-sky-500/10 blur-[100px] pointer-events-none rounded-full" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge Pill Superior */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.09] backdrop-blur-md mb-8">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-mono font-medium text-slate-300 tracking-wide uppercase">
            Plataformas Digitais Governamentais & Corporativas
          </span>
        </div>

        {/* Headline Monumental */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white max-w-5xl mx-auto leading-[1.08]">
          Tecnologia que transforma <br className="hidden sm:inline" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-sky-300 to-indigo-300">
            ideias em soluções.
          </span>
        </h1>

        {/* Subtítulo Tecnológico */}
        <p className="mt-6 sm:mt-8 text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-normal">
          Desenvolvemos ecossistemas inteligentes para modernizar processos, conectar cidadãos e transformar a gestão de organizações públicas e privadas com alta engenharia e segurança.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/solucoes"
            className="btn-primary w-full sm:w-auto text-base !py-3.5 !px-7"
          >
            <span>Conheça nossas soluções</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/contato"
            className="btn-secondary w-full sm:w-auto text-base !py-3.5 !px-7"
          >
            <span>Fale com a Ultimate</span>
          </Link>
        </div>

        {/* Métricas rápidas / Credibilidade */}
        <div className="mt-12 pt-8 border-t border-white/[0.06] grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-left">
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <div className="text-xs font-mono text-slate-400 uppercase">Arquitetura</div>
            <div className="text-sm font-semibold text-white mt-0.5">100% Código Próprio</div>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <div className="text-xs font-mono text-slate-400 uppercase">Infraestrutura</div>
            <div className="text-sm font-semibold text-white mt-0.5">PostgreSQL & Docker</div>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <div className="text-xs font-mono text-slate-400 uppercase">Segurança</div>
            <div className="text-sm font-semibold text-white mt-0.5">Conformidade LGPD & LRF</div>
          </div>
          <div className="p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
            <div className="text-xs font-mono text-slate-400 uppercase">Operação</div>
            <div className="text-sm font-semibold text-white mt-0.5">Produção Homologada</div>
          </div>
        </div>

        {/* BROWSER SHOWCASE MOCKUP (Estilo OpenBot) */}
        <div className="mt-16 max-w-5xl mx-auto">
          {/* Seletor de Abas de Sistemas */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 scrollbar-none px-2">
            {PREVIEW_TABS.map((tab) => {
              const isSelected = activeTab.id === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all whitespace-nowrap flex items-center gap-2 border ${
                    isSelected
                      ? 'bg-blue-600/20 border-blue-500/50 text-white shadow-lg shadow-blue-500/10'
                      : 'bg-white/[0.03] border-white/[0.06] text-slate-400 hover:text-slate-200 hover:bg-white/[0.06]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      isSelected ? 'bg-blue-400' : 'bg-slate-500'
                    }`}
                  />
                  <span>{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* Janela de Navegador Estilizada */}
          <div className="browser-mockup text-left mt-3">
            {/* Header com botões de janela e barra de endereço */}
            <div className="browser-header justify-between">
              <div className="flex items-center gap-4">
                <div className="window-dots">
                  <span className="window-dot window-dot-red" />
                  <span className="window-dot window-dot-yellow" />
                  <span className="window-dot window-dot-green" />
                </div>
                <div className="browser-address hidden sm:flex">
                  <ShieldCheck className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                  <span className="truncate">{activeTab.url}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {activeTab.badge}
                </span>
                <Link
                  href={`/solucoes/${activeTab.slug}`}
                  className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center gap-1 transition-colors"
                >
                  <span>Ver Detalhes</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Imagem do Sistema */}
            <div className="relative aspect-[16/10] w-full bg-[#0a0c10] overflow-hidden group">
              <Image
                src={activeTab.image}
                alt={activeTab.name}
                fill
                className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.01]"
                priority
              />

              {/* Tarja inferior transparente com informações do produto */}
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 bg-gradient-to-t from-[#090b0e] via-[#090b0e]/85 to-transparent flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                    {activeTab.name}
                    <span className="text-xs font-mono font-normal text-slate-400 hidden sm:inline">
                      — {activeTab.tagline}
                    </span>
                  </h3>
                  <p className="text-xs text-slate-400 sm:hidden mt-0.5">{activeTab.tagline}</p>
                </div>

                <Link
                  href={`/solucoes/${activeTab.slug}`}
                  className="btn-primary text-xs !py-2 !px-4 whitespace-nowrap shadow-md"
                >
                  <span>Explorar Solução</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
