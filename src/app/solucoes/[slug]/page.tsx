import React, { Suspense } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScreenCarousel from '@/components/screens/ScreenCarousel';
import { PRODUCT_SCREENS } from '@/components/screens/catalog';
import { SOLUCOES } from '@/data/solucoes';
import {
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Users,
  ArrowRight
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
      images: [PRODUCT_SCREENS[slug][0].src],
    },
  };
}

async function SolucaoDetalhePage({ params }: Props) {
  const { slug } = await params;
  const solucao = SOLUCOES.find((s) => s.slug === slug);

  if (!solucao) {
    notFound();
  }

  const screens = PRODUCT_SCREENS[slug];

  return (
    <div className="min-h-screen bg-bg flex flex-col text-ink">
      <Navbar />

      <main className="flex-1">
        {/* Header da Solução */}
        <section className="relative pt-12 pb-16 bg-bg border-b border-line overflow-hidden">
          {/* Spotlight suave */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-radial-spotlight pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Navegação de retorno */}
            <div className="mb-8">
              <Link
                href="/solucoes"
                className="inline-flex items-center gap-2 text-xs font-mono text-muted hover:text-white transition-colors"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Voltar ao Catálogo de Soluções</span>
              </Link>
            </div>

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-4 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="eyebrow inline-flex items-center gap-2 [&>svg]:hidden ">
                    {solucao.categoriaLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-white/[0.04] border border-line text-ink">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7fc29b]" />
                    {solucao.badgeStatus}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white leading-tight">
                  {solucao.nome}
                </h1>

                <p className="text-lg sm:text-xl text-ink font-medium leading-relaxed">
                  {solucao.tagline}
                </p>
              </div>

              {/* Botão de Contato / Demonstração no Topo */}
              <div className="flex-shrink-0 flex flex-col sm:flex-row lg:flex-col gap-3">
                <Link
                  href={`/contato?solucao=${solucao.slug}`}
                  className="btn-primary text-sm !py-3.5 !px-6 text-center"
                >
                  <span>Ver uma demonstração guiada</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

          </div>
        </section>

        {screens && (
          <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8" aria-label={`Telas de ${solucao.nome}`}>
            <div className="mb-6 max-w-3xl">
              <p className="text-sm text-accent">{slug === 'crm-publico' ? 'Explore o protótipo de atendimento' : 'Veja a rotina nas telas do sistema'}</p>
              <h2 className="mt-3 text-2xl font-medium sm:text-3xl">O que sua equipe vê. O que consegue resolver.</h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">{screens[0].source} Selecione uma etapa ou amplie a tela para conferir os detalhes.</p>
            </div>
            <ScreenCarousel product={solucao.nome} slides={screens} showAllScenes />
          </section>
        )}

        {/* Visão Geral & O Problema que Resolve */}
        <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Descrição Detalhada (7 Colunas) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl font-medium text-white mb-4">
                  Como entra na sua rotina
                </h2>
                <p className="text-base text-ink leading-relaxed">
                  {solucao.descricaoCompleta}
                </p>
              </div>

              {/* Box de Problema Resolvido */}
              <div className="p-6 rounded-2xl bg-amber-500/[0.04] border border-amber-500/20 space-y-2">
                <div className="flex items-center gap-2 text-sm font-medium text-amber-400">
                  <AlertTriangle className="w-4 h-4" />
                  <span>A rotina que precisa mudar</span>
                </div>
                <p className="text-sm text-ink leading-relaxed">
                  {solucao.problema}
                </p>
              </div>

              {/* Benefícios Práticos */}
              <div className="pt-4 space-y-3">
                <h3 className="text-lg font-medium text-white">
                  O que sua equipe passa a acompanhar
                </h3>
                <div className="grid grid-cols-1 gap-2.5">
                  {solucao.beneficios.map((b, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                      <CheckCircle2 className="w-4 h-4 text-[#7fc29b] flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-ink">{b}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar: Público-Alvo e Arquitetura Técnica (5 Colunas) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Box Público-Alvo */}
              <div className="p-6 rounded-2xl glass-card space-y-4">
                <div className="flex items-center gap-2 text-sm font-medium text-white">
                  <Users className="w-4 h-4 text-accent" />
                  <span>Quem usa no dia a dia</span>
                </div>
                <ul className="space-y-2 text-xs text-ink">
                  {solucao.publicoAlvo.map((p, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-ink text-bg" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-line p-6">
                <p className="text-sm text-accent">Com a identidade da sua instituição</p>
                <h3 className="mt-3 text-xl font-medium">Sua equipe precisa se reconhecer na demonstração.</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted">As telas apresentam Prefeitura Municipal e dados fictícios. Na demonstração guiada, conversamos sobre seus setores, serviços e rotina para definir a personalização e o escopo da implantação.</p>
                <Link href={`/contato?solucao=${solucao.slug}`} className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm text-accent">Conversar sobre minha instituição <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Final da Página Individual */}
        <section className="py-20 border-t border-line bg-bg relative">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
            <h2 className="text-3xl sm:text-5xl font-medium text-white">
              Quer ver o {solucao.nome} em funcionamento?
            </h2>
            <p className="text-base text-ink max-w-xl mx-auto leading-relaxed">
              Conte como sua equipe trabalha hoje. Vamos percorrer um cenário da sua rotina, mostrar os recursos e conversar sobre a implantação.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={`/contato?solucao=${solucao.slug}`}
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

export default function Page(props: Props) {
  return <Suspense fallback={<div className="min-h-screen bg-bg text-ink"><Navbar /><main className="mx-auto max-w-7xl px-5 py-16" aria-busy="true"><p role="status">Carregando a demonstração do sistema…</p></main><Footer /></div>}><SolucaoDetalhePage {...props} /></Suspense>;
}
