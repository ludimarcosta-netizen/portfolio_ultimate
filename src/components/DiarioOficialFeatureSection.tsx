import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Search, FileCode2, Check, BookOpen, Smartphone, ShieldCheck, Printer } from 'lucide-react';

export default function DiarioOficialFeatureSection() {
  return (
    <section className="relative py-24 border-t border-white/[0.08] overflow-hidden bg-[#090b0e]">
      {/* Luz ambiente indigo/azul */}
      <div className="absolute right-1/4 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header do Sistema */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                Solução 04 • Atos Oficiais & Imprensa Oficial
              </span>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Certificação ICP-Brasil
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-2xl leading-tight">
              DIÁRIO OFICIAL: Publicação instantânea e consulta inteligente de atos.
            </h2>
          </div>

          <p className="text-base text-slate-400 max-w-md leading-relaxed">
            Elimine custos de impressão gráfica com fluxo editorial moderno, reserva automática de numeração de leis e leitor digital de alta legibilidade.
          </p>
        </div>

        {/* Grid Principal: Mockup Duplo (Desktop + Mobile) + Recursos */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Mockups de Captura Real (7 Colunas) */}
          <div className="lg:col-span-7 relative">
            {/* Mockup Desktop Principal */}
            <div className="browser-mockup shadow-2xl shadow-indigo-500/5">
              <div className="browser-header">
                <div className="window-dots">
                  <span className="window-dot window-dot-red" />
                  <span className="window-dot window-dot-yellow" />
                  <span className="window-dot window-dot-green" />
                </div>
                <div className="browser-address">
                  <Search className="w-3 h-3 text-indigo-400 flex-shrink-0" />
                  <span>https://doe.prefeitura.lan/edicoes/busca?termo=decreto</span>
                </div>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#0a0c10] overflow-hidden">
                <Image
                  src="/screenshots/doe-desktop.png"
                  alt="Interface Desktop do Diário Oficial Eletrônico"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Mockup Mobile Flutuante Sobreposto */}
            <div className="hidden sm:block absolute -bottom-6 -right-4 w-44 md:w-52 rounded-2xl bg-[#090b0e] p-2 border border-white/20 shadow-2xl shadow-black/80">
              <div className="rounded-xl overflow-hidden border border-white/10 relative aspect-[9/16] bg-black">
                <Image
                  src="/screenshots/doe-mobile-reader.png"
                  alt="Leitor Mobile do Diário Oficial"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="text-[10px] font-mono text-center text-slate-400 pt-1.5 flex items-center justify-center gap-1">
                <Smartphone className="w-3 h-3 text-indigo-400" />
                <span>Leitor Otimizado</span>
              </div>
            </div>
          </div>

          {/* Destaques do DOE (5 Colunas) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Printer className="w-4 h-4 text-indigo-400" />
                  <span>R$ 0,00 em Custos de Impressão Gráfica</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Substituição total de contratos de publicação em jornais e gráficas por meio oficial eletrônico com validade jurídica assegurada por lei municipal.
                </p>
              </div>

              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Search className="w-4 h-4 text-indigo-400" />
                  <span>Busca Textual Instantânea de Atos e Leis</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Cidadãos e advogados encontram qualquer portaria, edital ou licitação em segundos digitando palavras-chave, número do ato ou período.
                </p>
              </div>

              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <ShieldCheck className="w-4 h-4 text-indigo-400" />
                  <span>Assinatura Digital & Carimbo de Tempo ICP</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Caderno oficial gerado em PDF com certificação digital que impede adulterações e atesta data e hora exatas de veiculação.
                </p>
              </div>

              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <FileCode2 className="w-4 h-4 text-indigo-400" />
                  <span>Reserva Inteligente de Numeração</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Controle que evita numerações duplicadas ou faltantes entre secretarias durante a elaboração de leis e decretos.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/solucoes/diario-oficial"
                className="btn-primary w-full sm:w-auto text-sm !py-3 !px-6"
              >
                <span>Conhecer o Diário Oficial</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="text-xs font-mono text-slate-400">
                Stack: Next.js • Express • PostgreSQL
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
