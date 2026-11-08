import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TramitaFeatureSection from '@/components/TramitaFeatureSection';
import ProgressaoFeatureSection from '@/components/ProgressaoFeatureSection';
import DiarioOficialFeatureSection from '@/components/DiarioOficialFeatureSection';
import SolutionsCatalogSection from '@/components/SolutionsCatalogSection';
import CompanyDifferentiatorsSection from '@/components/CompanyDifferentiatorsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'Ultimate Soluções e Tecnologia Ltda. | Plataformas Digitais & GovTech',
  description: 'Desenvolvimento de plataformas inteligentes, sistemas web de missão crítica e soluções digitais especializadas na modernização da gestão pública e privada.',
  openGraph: {
    title: 'Ultimate Soluções e Tecnologia Ltda.',
    description: 'Tecnologia que transforma ideias em soluções para governos e empresas.',
    images: ['/brand/ultimate-hero.png'],
  }
};

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#090b0e] flex flex-col selection:bg-blue-600 selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section com Preview Interativo de Sistemas */}
        <HeroSection />

        {/* Seções de Destaque Individual dos Principais Produtos (Estilo OpenBot) */}
        <div id="solucoes-destaque">
          <TramitaFeatureSection />
          <ProgressaoFeatureSection />
          <DiarioOficialFeatureSection />
        </div>

        {/* Vitrine Geral com Catálogo de Todas as Soluções e Filtros */}
        <SolutionsCatalogSection />

        {/* Diferenciais Técnicos e Arquitetura */}
        <CompanyDifferentiatorsSection />

        {/* Contato Comercial & Agendamento */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
