import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, FileCheck, Shield, Users, Layers, QrCode, Cpu, Clock } from 'lucide-react';

export default function TramitaFeatureSection() {
  return (
    <section className="relative py-24 border-t border-white/[0.08] overflow-hidden bg-[#090b0e]">
      {/* Luz ambiente azul discreta */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[140px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header do Sistema */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Solução 01 • Gestão Documental & Protocolo
              </span>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Em Produção
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-2xl leading-tight">
              TRAMITA: O fim do papel na gestão pública.
            </h2>
          </div>

          <p className="text-base text-slate-400 max-w-md leading-relaxed">
            Plataforma corporativa de tramitação eletrônica, protocolo digital, assinaturas com QR Code e portal de autoatendimento para o cidadão.
          </p>
        </div>

        {/* Grid Principal: Mockup Grande + Funcionalidades */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Mockup Visual de Grande Escala (7 Colunas) */}
          <div className="lg:col-span-7">
            <div className="browser-mockup shadow-2xl shadow-blue-500/5">
              <div className="browser-header">
                <div className="window-dots">
                  <span className="window-dot window-dot-red" />
                  <span className="window-dot window-dot-yellow" />
                  <span className="window-dot window-dot-green" />
                </div>
                <div className="browser-address">
                  <Shield className="w-3 h-3 text-emerald-400 flex-shrink-0" />
                  <span>https://tramita.prefeitura.lan/central/acoes</span>
                </div>
              </div>

              <div className="relative aspect-[16/10] w-full bg-[#0d1117] overflow-hidden">
                <Image
                  src="/screenshots/login-bioluminescencia.webp"
                  alt="Interface do Sistema Tramita"
                  fill
                  className="object-cover object-center"
                />
                
                {/* Overlay com logo e selo */}
                <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 flex items-center gap-3">
                  <div className="relative w-8 h-8">
                    <Image
                      src="/brand/tramita-icon.png"
                      alt="Ícone Tramita"
                      fill
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white leading-none">Tramita Gov</div>
                    <div className="text-[10px] font-mono text-slate-400">v2.4 Enterprise</div>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-emerald-500/90 text-white font-mono text-xs font-bold shadow-lg flex items-center gap-1.5">
                  <FileCheck className="w-3.5 h-3.5" />
                  <span>101 Serviços Mapeados</span>
                </div>
              </div>
            </div>
          </div>

          {/* Destaques Técnicos & Botão (5 Colunas) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-4">
              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Layers className="w-4 h-4 text-blue-400" />
                  <span>Catálogo de 101 Serviços Municipais</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Formulários inteligentes, roteamento automático de secretarias, exigências documentais e cálculo automático de prazos.
                </p>
              </div>

              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <QrCode className="w-4 h-4 text-blue-400" />
                  <span>Assinatura Digital & Validação por QR Code</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Assinatura individual e em lote com hash SHA-256 e chave de autenticidade acessível publicamente sem necessidade de login.
                </p>
              </div>

              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Users className="w-4 h-4 text-blue-400" />
                  <span>Organograma Hierárquico Multinível</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Estrutura de secretarias, diretorias e divisões com caixas de entrada por setor e perfis de acesso granulares (RBAC).
                </p>
              </div>

              <div className="p-4 rounded-xl glass-card space-y-1.5">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span>Máquina de Estados e Auditoria Total</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Controle do ciclo de vida: Entrada → Em Análise → Despacho → Devolvido → Concluído, com registro indelével de IP e autor.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
              <Link
                href="/solucoes/tramita"
                className="btn-primary w-full sm:w-auto text-sm !py-3 !px-6"
              >
                <span>Conhecer o Sistema Tramita</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <div className="text-xs font-mono text-slate-400">
                Stack: Fastify • Next.js 16 • PostgreSQL
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
