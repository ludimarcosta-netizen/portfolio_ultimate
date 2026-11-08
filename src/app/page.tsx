import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProductFeature from '@/components/ProductFeature';
import MetricsSection from '@/components/MetricsSection';
import ProcessFlowSection from '@/components/ProcessFlowSection';
import SegmentsCtaSection from '@/components/SegmentsCtaSection';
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
    <div className="min-h-screen bg-bg flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section com Preview Interativo de Sistemas */}
        <HeroSection />
        <MetricsSection />

        {/* Produtos em destaque */}
        <div id="solucoes-destaque">
          <ProductFeature slug="tramita" image="/screenshots/login-bioluminescencia.webp" tone="#e8b04a" />
          <ProductFeature slug="diario-oficial" image="/screenshots/doe-desktop.png" tone="#7aa7d6" flip />
          <ProductFeature slug="progressao" image="/brand/logo-progressao.webp" contain tone="#7fc29b" />
        </div>

        <ProcessFlowSection />

        {/* Vitrine Geral com Catálogo de Todas as Soluções e Filtros */}
        <SolutionsCatalogSection />

        {/* Diferenciais Técnicos e Arquitetura */}
        <CompanyDifferentiatorsSection />

        <SegmentsCtaSection />

        {/* Contato Comercial & Agendamento */}
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}
