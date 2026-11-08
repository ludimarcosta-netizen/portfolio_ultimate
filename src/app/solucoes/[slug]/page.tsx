import React from 'react';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { SOLUCOES, Solucao } from '@/data/solucoes';
import {
  ArrowLeft,
  CheckCircle2,
  ShieldCheck,
  AlertTriangle,
  Users,
  Cpu,
  Layers,
  ArrowRight,
  Database,
  ExternalLink,
  Lock,
  Server
} from 'lucide-react';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SOLUCOES.map((solucao) => ({
    slug: solucao.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const solucao = SOLUCOES.find((s) => s.slug === slug);

  if (!solucao) {
    return {
      title: 'Solução não encontrada | Ultimate',
    };
  }

  return {
    title: `${solucao.nome} | Ultimate Soluções e Tecnologia Ltda.`,
    description: solucao.descricaoCurta,
    openGraph: {
      title: `${solucao.nome} — ${solucao.tagline}`,
      description: solucao.descricaoCurta,
      images: [solucao.screenshotPrincipal || '/brand/ultimate-hero.png'],
    },
  };
}

export default async function SolucaoDetalhePage({ params }: Props) {
  const { slug } = await params;
  const solucao = SOLUCOES.find((s) => s.slug === slug);

  if (!solucao) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#090b0e] flex flex-col text-slate-300">
      <Navbar />

      <main className="flex-1">
        {/* Header da Solução */}
        <section className="relative pt-12 pb-16 bg-grid-tech border-b border-white/[0.08] overflow-hidden">
          {/* Spotlight suave */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-radial-spotlight pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Navegação de retorno */}
            <div className="mb-8">
              <Link
                href="/solucoes"
                className="inline-flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Voltar ao Catálogo de Soluções</span>
              </Link>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                    {solucao.categoriaLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-white/[0.04] border border-white/[0.08] text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                    {solucao.badgeStatus}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
                  {solucao.nome}
                </h1>

                <p className="text-lg sm:text-xl text-slate-300 font-medium leading-relaxed">
                  {solucao.tagline}
                </p>
              </div>

              {/* Botão de Contato / Demonstração no Topo */}
              <div className="flex-shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  href="/contato"
                  className="btn-primary text-sm !py-3.5 !px-6 text-center"
                >
                  <span>Agendar Demonstração</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                {solucao.urlExemplo && (
                  <div className="text-[11px] font-mono text-slate-400 text-center lg:text-right">
                    Ambiente: <span className="text-slate-300">{solucao.urlExemplo}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Métricas do Sistema */}
            {solucao.metricas && solucao.metricas.length > 0 && (
              <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {solucao.metricas.map((m, idx) => (
                  <div key={idx} className="p-4 rounded-xl glass-card">
                    <div className="text-xs font-mono text-slate-400 uppercase tracking-wide">
                      {m.label}
                    </div>
                    <div className="text-xl sm:text-2xl font-bold text-white mt-1">
                      {m.valor}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Mockup / Imagem Principal da Interface */}
        <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="browser-mockup">
            <div className="browser-header">
              <div className="window-dots">
                <span className="window-dot window-dot-red" />
                <span className="window-dot window-dot-yellow" />
                <span className="window-dot window-dot-green" />
              </div>
              <div className="browser-address">
                <ShieldCheck className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                <span>https://{solucao.urlExemplo || `${solucao.slug}.prefeitura.lan`}</span>
              </div>
            </div>

            <div className="relative aspect-[16/9] w-full bg-[#0a0c10] overflow-hidden">
              <Image
                src={solucao.screenshotPrincipal || '/brand/ultimate-hero.png'}
                alt={`Interface do sistema ${solucao.nome}`}
                fill
                className="object-cover object-top"
                priority
              />
            </div>
          </div>
        </section>

        {/* Visão Geral & O Problema que Resolve */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Descrição Detalhada (7 Colunas) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">
                  Visão Geral da Solução
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  {solucao.descricaoCompleta}
                </p>
              </div>

              {/* Box de Problema Resolvido */}
              <div className="p-6 rounded-2xl bg-amber-500/[0.04] border border-amber-500/20 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-amber-400">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Desafio que Esta Solução Elimina</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {solucao.problema}
                </p>
              </div>

              {/* Benefícios Práticos */}
              <div className="pt-4 space-y-3">
                <h3 className="text-lg font-bold text-white">
                  Benefícios Práticos para a Gestão
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {solucao.beneficios.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-200">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar: Público-Alvo e Arquitetura Técnica (5 Colunas) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Box Público-Alvo */}
              <div className="p-6 rounded-2xl glass-card space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span>Público-Alvo e Usuários</span>
                </div>
                <ul className="space-y-2 text-xs text-slate-300">
                  {solucao.publicoAlvo.map((p, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Box Especificações Técnicas */}
              <div className="p-6 rounded-2xl glass-card space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <Cpu className="w-4 h-4 text-blue-400" />
                  <span>Arquitetura de Engenharia</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="font-mono text-slate-400 block mb-0.5">FRONTEND</span>
                    <span className="text-slate-200">{solucao.stack.frontend}</span>
                  </div>
                  <div>
                    <span className="font-mono text-slate-400 block mb-0.5">BACKEND</span>
                    <span className="text-slate-200">{solucao.stack.backend}</span>
                  </div>
                  <div>
                    <span className="font-mono text-slate-400 block mb-0.5">BANCO DE DADOS</span>
                    <span className="text-slate-200">{solucao.stack.database}</span>
                  </div>
                  <div>
                    <span className="font-mono text-slate-400 block mb-0.5">INFRAESTRUTURA</span>
                    <span className="text-slate-200">{solucao.stack.infra}</span>
                  </div>
                  {solucao.stack.destaques.length > 0 && (
                    <div className="pt-2 border-t border-white/[0.05]">
                      <span className="font-mono text-slate-400 block mb-1">DESTAQUES DE SEGURANÇA</span>
                      <div className="flex flex-wrap gap-1.5">
                        {solucao.stack.destaques.map((d, idx) => (
                          <span key={idx} className="px-2 py-0.5 rounded bg-white/[0.04] text-[11px] text-slate-300 border border-white/[0.06]">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Grade de Funcionalidades Efetivamente Verificadas */}
        <section className="py-16 border-t border-white/[0.08] bg-[#07090c]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="text-xs font-mono text-blue-400 uppercase tracking-wider block mb-1">
                Recursos Comprovados
              </span>
              <h2 className="text-2xl sm:text-4xl font-bold text-white">
                Funcionalidades Efetivamente Implementadas
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {solucao.funcionalidades.map((func, idx) => (
                <div key={idx} className="p-6 rounded-2xl glass-card space-y-2">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 text-xs font-mono font-bold">
                    0{idx + 1}
                  </div>
                  <h3 className="text-base font-bold text-white pt-1">
                    {func.titulo}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {func.descricao}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Galeria de Telas Adicionais (quando houver) */}
        {solucao.screenshotsGaleria && solucao.screenshotsGaleria.length > 1 && (
          <section className="py-16 border-t border-white/[0.08] bg-[#090b0e]">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-8">
                <span className="text-xs font-mono text-blue-400 uppercase tracking-wider block mb-1">
                  Galeria do Sistema
                </span>
                <h2 className="text-2xl font-bold text-white">
                  Telas e Componentes da Interface
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {solucao.screenshotsGaleria.slice(1).map((scr, idx) => (
                  <div key={idx} className="browser-mockup">
                    <div className="browser-header">
                      <div className="window-dots">
                        <span className="window-dot window-dot-red" />
                        <span className="window-dot window-dot-yellow" />
                        <span className="window-dot window-dot-green" />
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">
                        Visualização de Módulo 0{idx + 2}
                      </div>
                    </div>
                    <div className="relative aspect-[16/10] w-full bg-[#0a0c10]">
                      <Image
                        src={scr}
                        alt={`Tela complementar do sistema ${solucao.nome}`}
                        fill
                        className="object-cover object-top"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Final da Página Individual */}
        <section className="py-20 border-t border-white/[0.08] bg-grid-tech relative">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
            <h2 className="text-3xl sm:text-5xl font-bold text-white">
              Quer ver o {solucao.nome} em funcionamento?
            </h2>
            <p className="text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
              Solicite uma sessão técnica guiada com a nossa equipe de engenharia para conhecer a operação completa do sistema em ambiente de demonstração.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contato"
                className="btn-primary !py-3.5 !px-8 text-sm"
              >
                <span>Solicitar Demonstração</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/solucoes"
                className="btn-secondary !py-3.5 !px-6 text-sm"
              >
                <span>Explorar Outras Soluções</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
