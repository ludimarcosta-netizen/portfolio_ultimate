'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ShieldCheck, Server, ArrowUpRight, Heart, Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full bg-[#07080a] border-t border-white/[0.08] pt-16 pb-12 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/[0.06]">
          {/* Coluna 1 & 2: Identidade */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <div className="relative h-10 w-44">
                <Image
                  src="/brand/ultimate-logo-light.png"
                  alt="Ultimate Soluções e Tecnologia"
                  fill
                  className="object-contain object-left"
                />
              </div>
            </Link>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Desenvolvimento de plataformas inteligentes, sistemas web de missão crítica e soluções digitais especializadas na modernização da gestão pública e privada.
            </p>
            <div className="pt-2 flex items-center gap-3 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Sistemas em Produção
              </span>
              <span>•</span>
              <span className="font-mono text-slate-400">Infraestrutura Dokploy & Docker</span>
            </div>
          </div>

          {/* Coluna 3: Gestão & Atos */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
              Gestão & Transparência
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/solucoes/tramita" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Tramita (Processos)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </Link>
              </li>
              <li>
                <Link href="/solucoes/site-institucional" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Site & Transparência</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </Link>
              </li>
              <li>
                <Link href="/solucoes/progressao" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Progressão Funcional (RH)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </Link>
              </li>
              <li>
                <Link href="/solucoes/diario-oficial" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Diário Oficial (DOE)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </Link>
              </li>
              <li>
                <Link href="/solucoes/painel-obras" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Painel de Obras (Centi)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 4: Serviços ao Cidadão */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
              Cidadão & Sociedade
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/solucoes/fila-creche" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Fila de Creche</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </Link>
              </li>
              <li>
                <Link href="/solucoes/agendamento-cin" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Agendamento de Serviços (CIN)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </Link>
              </li>
              <li>
                <Link href="/solucoes/gerenciamento-turmas" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Gerenciamento de Turmas</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </Link>
              </li>
              <li>
                <Link href="/solucoes/ranking-xadrez" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Ranking de Xadrez</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </Link>
              </li>
              <li>
                <Link href="/solucoes/memorias-chapadao" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Memórias & Acervo Histórico</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </Link>
              </li>
              <li>
                <Link href="/solucoes/apuracao-eleicoes" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Apuração Paralela (TSE)</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-400" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Coluna 5: Institucional */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-200">
              Institucional
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/sobre" className="hover:text-white transition-colors">
                  Quem Somos
                </Link>
              </li>
              <li>
                <Link href="/#diferenciais" className="hover:text-white transition-colors">
                  Diferenciais Técnicos
                </Link>
              </li>
              <li>
                <Link href="/solucoes" className="hover:text-white transition-colors">
                  Catálogo Completo
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-white transition-colors">
                  Solicitar Proposta
                </Link>
              </li>
              <li>
                <Link href="/contato" className="hover:text-white transition-colors">
                  Agendar Demonstração
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Rodapé inferior */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © 2026 Ultimate Soluções e Tecnologia Ltda. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <span>Tecnologia Nacional</span>
            <span>•</span>
            <span>Conformidade LGPD & LRF</span>
            <span>•</span>
            <span className="font-mono text-slate-400">Next.js • PostgreSQL • Docker</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
