import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import SolutionsCatalogSection from '@/components/SolutionsCatalogSection';
import ContactSection from '@/components/ContactSection';
import { Layers } from 'lucide-react';

export const metadata = {
  title: 'Catálogo de Soluções | Ultimate Soluções e Tecnologia Ltda.',
  description: 'Conheça todas as plataformas e sistemas desenvolvidos pela Ultimate para gestão pública, transparência, educação, esporte e cidadania.',
};

export default function SolucoesPage() {
  return (
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Topo da página */}
        <div className="pt-16 pb-12 bg-grid-tech border-b border-line relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <div className="eyebrow inline-flex items-center gap-2 [&>svg]:hidden mb-4">
              <Layers className="w-3.5 h-3.5" />
              <span>Portfólio de Soluções</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-medium tracking-tight text-white">
              Catálogo de Sistemas & Plataformas
            </h1>
            <p className="mt-4 text-base sm:text-lg text-ink max-w-2xl mx-auto leading-relaxed">
              Explore o portfólio completo de tecnologias desenvolvidas pela Ultimate. Soluções projetadas para transformar processos analógicos em fluxos digitais de alto rendimento.
            </p>
          </div>
        </div>

        {/* Componente Interativo de Catálogo */}
        <SolutionsCatalogSection />

        {/* Chamada para Contato */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
