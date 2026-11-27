import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import ProductFeature from '@/components/ProductFeature';
import ProcessFlowSection from '@/components/ProcessFlowSection';
import SolutionsCatalogSection from '@/components/SolutionsCatalogSection';
import CompanyDifferentiatorsSection from '@/components/CompanyDifferentiatorsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import './landing.css';

export const metadata = {
  title: 'Ultimate Soluções e Tecnologia Ltda. | Plataformas Digitais & GovTech',
  description: 'A Ultimate desenvolve sistemas para a gestão municipal. Explore soluções para protocolo, carreira do servidor, educação, transparência e atendimento.',
  openGraph: {
    title: 'Ultimate Soluções e Tecnologia Ltda.',
    description: 'Produtora de sistemas para a gestão municipal.',
    images: ['/brand/ultimate-logo.png'],
  }
};

export default function HomePage() {
  return (
    <div className="landing min-h-screen bg-bg flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProductFeature />
        <ProcessFlowSection />
        <SolutionsCatalogSection presentation="index" />
        <CompanyDifferentiatorsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
