import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShieldCheck, Target, Eye, Sparkles, Building2, Code2, Server, Lock, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Sobre a Ultimate | Ultimate Soluções e Tecnologia Ltda.',
  description: 'Conheça a Ultimate Soluções e Tecnologia Ltda., empresa brasileira especializada no desenvolvimento de plataformas corporativas e governança digital.',
};

export default function SobrePage() {
  return (
    <div className="min-h-screen bg-[#090b0e] flex flex-col text-slate-300">
      <Navbar />

      <main className="flex-1">
        {/* Hero Institucional */}
        <section className="relative pt-16 pb-20 bg-grid-tech border-b border-white/[0.08] overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[450px] bg-radial-spotlight pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-white/[0.04] border border-white/[0.08] text-blue-400 mb-6">
              <Building2 className="w-3.5 h-3.5" />
              <span>Institucional • Ultimate Soluções e Tecnologia Ltda.</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-tight">
              Construindo os pilares digitais da administração moderna.
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              A Ultimate Soluções e Tecnologia Ltda. é uma empresa de base tecnológica focada na engenharia de software de alto impacto, especializada no desenvolvimento de ecossistemas digitais para governança pública, transparência ativa e eficiência de processos.
            </p>
          </div>
        </section>

        {/* Missão, Visão e Filosofia */}
        <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card rounded-2xl p-8 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Nossa Missão</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Transformar a relação entre cidadãos, servidores e instituições por meio de sistemas digitais intuitivos, seguros e imutáveis, eliminando a burocracia do papel e otimizando o gasto público.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-8 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Nossa Visão</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Ser referência nacional em tecnologia governamental (GovTech), reconhecida pela robustez matemática de nossos algoritmos, pela sobriedade de design e pelo compromisso com a soberania de dados.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-8 space-y-4">
              <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white">Nossos Valores</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Integridade no código, conformidade estrita às leis (LGPD, LRF, LAI), respeito aos recursos públicos, ausência de soluções cosméticas e entrega de valor comprovável aos usuários finais.
              </p>
            </div>
          </div>
        </section>

        {/* Nossa Filosofia de Engenharia */}
        <section className="py-20 border-t border-white/[0.08] bg-[#07090c]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-mono text-blue-400 uppercase tracking-wider block">
                  Filosofia de Construção
                </span>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
                  Software sério feito para durar e resistir a auditorias.
                </h2>
                <p className="text-base text-slate-300 leading-relaxed">
                  Não vendemos protótipos nem utilizamos sistemas de terceiros com marcas brancas. Toda solução do nosso catálogo é desenvolvida internamente com arquitetura controlada, garantindo total independência e capacidade de adaptação às leis municipais e estaduais.
                </p>
                <div className="space-y-3 pt-2">
                  <div className="flex items-start gap-3">
                    <Code2 className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white text-sm block">Código Limpo e Tipado:</strong>
                      <span className="text-xs text-slate-400">Next.js, TypeScript e Python com validações em tempo de compilação.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Server className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white text-sm block">Contêineres e Portabilidade:</strong>
                      <span className="text-xs text-slate-400">Deploy isolado via Docker e Dokploy com healthchecks e backups automáticos.</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Lock className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-white text-sm block">Soberania e Privacidade:</strong>
                      <span className="text-xs text-slate-400">Bancos PostgreSQL próprios sem dependências de nuvens externas fechadas.</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="browser-mockup">
                  <div className="browser-header">
                    <div className="window-dots">
                      <span className="window-dot window-dot-red" />
                      <span className="window-dot window-dot-yellow" />
                      <span className="window-dot window-dot-green" />
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">
                      ultimate.solucoes.tecnologia
                    </div>
                  </div>
                  <div className="relative aspect-[16/10] w-full bg-[#0a0c10] p-8 flex items-center justify-center">
                    <div className="relative w-72 h-32">
                      <Image
                        src="/brand/ultimate-logo-light.png"
                        alt="Logotipo Ultimate"
                        fill
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Institucional */}
        <section className="py-20 border-t border-white/[0.08] bg-grid-tech">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Pronto para conversar com a nossa equipe?
            </h2>
            <p className="text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
              Descubra como os sistemas da Ultimate podem ser implantados no seu município ou organização com rapidez e total suporte técnico.
            </p>
            <div className="pt-2">
              <Link
                href="/contato"
                className="btn-primary !py-3.5 !px-8 text-sm"
              >
                <span>Fale Conosco Agora</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
