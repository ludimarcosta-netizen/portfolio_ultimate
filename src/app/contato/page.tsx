import React, { Suspense } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactSection from '@/components/ContactSection';
import { MessageSquare } from 'lucide-react';

export const metadata = {
  title: 'Contato & Demonstração | Ultimate Soluções e Tecnologia Ltda.',
  description: 'Solicite uma demonstração técnica das plataformas da Ultimate Soluções e Tecnologia Ltda. para sua prefeitura ou órgão público.',
};

async function SelectedContact({ searchParams }: { searchParams: Promise<{ solucao?: string }> }) {
  const { solucao } = await searchParams;
  return <ContactSection initialSolution={solucao} />;
}

export default function ContatoPage({ searchParams }: { searchParams: Promise<{ solucao?: string }> }) {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Topo da página */}
        <div className="pt-16 pb-12 bg-grid-tech border-b border-line relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="eyebrow inline-flex items-center gap-2 [&>svg]:hidden mb-4">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Canais de Atendimento</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-medium tracking-tight text-white">
              Fale com a Ultimate
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink max-w-2xl mx-auto leading-relaxed">
              Estamos prontos para atender prefeituras, câmaras, secretarias e entidades privadas. Entre em contato para agendar uma demonstração ou receber uma proposta técnica.
            </p>
          </div>
        </div>

        {/* Formulário Comercial */}
        <Suspense fallback={<p role="status" className="p-8 text-ink">Carregando formulário…</p>}><SelectedContact searchParams={searchParams} /></Suspense>
      </main>

      <Footer />
    </div>
  );
}
