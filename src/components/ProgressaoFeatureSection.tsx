import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Award, ShieldAlert, FileText, CheckCircle2, TrendingUp, Calendar, Lock } from 'lucide-react';

export default function ProgressaoFeatureSection() {
  return (
    <section className="relative py-24 border-t border-white/[0.08] overflow-hidden bg-[#07090c]">
      {/* Luz ambiente ciano/esmeralda */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-cyan-600/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header do Sistema */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                Solução 03 • Recursos Humanos & Planos de Carreira
              </span>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Segurança Jurídica LRF
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-2xl leading-tight">
              PROGRESSÃO FUNCIONAL: Controle de carreira sem passivos trabalhistas.
            </h2>
          </div>

          <p className="text-base text-slate-400 max-w-md leading-relaxed">
            Gestão automatizada da evolução funcional de servidores por antiguidade e qualificação, semáforo de 120 dias e auditoria integral de decisões.
          </p>
        </div>

        {/* Grid Principal: Destaques + Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Coluna de Benefícios & KPIs (5 Colunas) */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <div className="space-y-4">
              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <ShieldAlert className="w-4 h-4 text-cyan-400" />
                  <span>Semáforo Visual de Prazos (120 Dias)</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Monitoramento contínuo dos 120 dias legais para conclusão de processos, alertando secretários e evitando multas e ações indenizatórias.
                </p>
              </div>

              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <TrendingUp className="w-4 h-4 text-cyan-400" />
                  <span>Controle do Limite Prudencial da LRF</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Cálculo do impacto financeiro da concessão de progressões antes da homologação, garantindo que o município não estoure o teto da folha.
                </p>
              </div>

              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Award className="w-4 h-4 text-cyan-400" />
                  <span>Avaliação por Comissão & Títulos Validados</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Junta de diplomas e certificados com hash SHA-256 e checklist guiado para a Comissão Permanente de Avaliação Funcional.
                </p>
              </div>

              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <FileText className="w-4 h-4 text-cyan-400" />
                  <span>Emissão de Portarias e Certidões Automatizadas</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Geração automática de portarias com numeração sequencial, texto oficial padronizado e encaminhamento direto para implantação em folha.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/solucoes/progressao"
                className="btn-primary w-full sm:w-auto text-sm !py-3 !px-6"
              >
                <span>Conhecer o Sistema Progressão</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="text-xs font-mono text-slate-400">
                Stack: Python 3.12 • Django • PostgreSQL
              </div>
            </div>
          </div>

          {/* Visual Showcase (7 Colunas) order-1 lg:order-2 */}
          <div className="lg:col-span-7 order-1 lg:order-2">
            <div className="browser-mockup shadow-2xl shadow-cyan-500/5">
              <div className="browser-header">
                <div className="window-dots">
                  <span className="window-dot window-dot-red" />
                  <span className="window-dot window-dot-yellow" />
                  <span className="window-dot window-dot-green" />
                </div>
                <div className="browser-address">
                  <Lock className="w-3 h-3 text-cyan-400 flex-shrink-0" />
                  <span>https://progressao.prefeitura.lan/processos</span>
                </div>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#0a0f15] p-6 flex flex-col justify-between overflow-hidden">
                {/* Visual estilizado de apresentação do sistema */}
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-xl bg-cyan-950/60 border border-cyan-500/30 p-2 flex items-center justify-center">
                      <Image
                        src="/brand/icone-progressao.png"
                        alt="Ícone Progressão"
                        width={32}
                        height={32}
                        className="object-contain"
                      />
                    </div>
                    <div>
                      <div className="text-base font-bold text-white">Sistema de Progressão Funcional</div>
                      <div className="text-xs font-mono text-cyan-400">Gestão de Carreiras • LC nº 163/2023</div>
                    </div>
                  </div>

                  <span className="px-3 py-1 rounded-full text-xs font-mono font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    Auditado TCE
                  </span>
                </div>

                {/* Banner Central com o Logotipo */}
                <div className="relative z-10 my-4 p-6 rounded-2xl bg-black/40 border border-white/[0.08] backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-6">
                  <div className="relative w-48 h-16 sm:w-60 sm:h-20">
                    <Image
                      src="/brand/logo-progressao.webp"
                      alt="Logo Progressão Funcional"
                      fill
                      className="object-contain object-left"
                    />
                  </div>
                  <div className="space-y-2 text-right">
                    <div className="text-xs font-mono text-slate-400">MÉTRICA CHAVE</div>
                    <div className="text-2xl font-bold text-emerald-400 font-mono">0 Passivos</div>
                    <div className="text-[11px] text-slate-300">Todos os prazos monitorados</div>
                  </div>
                </div>

                {/* Cards rápidos inferiores */}
                <div className="relative z-10 grid grid-cols-3 gap-3 text-center">
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <div className="text-[10px] font-mono text-slate-400">ANTIGUIDADE</div>
                    <div className="text-xs font-bold text-white mt-0.5">Cálculo Automático</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <div className="text-[10px] font-mono text-slate-400">QUALIFICAÇÃO</div>
                    <div className="text-xs font-bold text-white mt-0.5">Cursos e Títulos</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-white/[0.03] border border-white/[0.06]">
                    <div className="text-[10px] font-mono text-slate-400">CERTIDÕES</div>
                    <div className="text-xs font-bold text-white mt-0.5">Hash SHA-256</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
