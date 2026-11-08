import React from 'react';
import { ShieldCheck, Cpu, Database, CheckCircle2, Server, Lock, Code2, Sparkles } from 'lucide-react';

export default function CompanyDifferentiatorsSection() {
  const pilares = [
    {
      icon: Code2,
      titulo: 'Engenharia de Software de Primeira Linha',
      descricao: 'Desenvolvemos soluções sólidas a partir de código moderno em TypeScript, Python e frameworks consolidados (Next.js, Fastify, Django), sem atalhos ou templates genéricos que degradam a experiência.'
    },
    {
      icon: Database,
      titulo: 'Bancos Relacionais & Integridade de Dados',
      descricao: 'Arquitetura com PostgreSQL 16 e 18, migrations versionadas, isolamento de instâncias, triggers de integridade e histórico de alterações com autoria e IP em cada transação.'
    },
    {
      icon: Lock,
      titulo: 'Soberania de Dados & Conformidade LGPD',
      descricao: 'Controle rigoroso de privacidade. Anonimização nativa em consultas públicas (creches e protocolos), hash SHA-256 em documentos oficiais e criptografia moderna de senhas com scrypt.'
    },
    {
      icon: Server,
      titulo: 'Deploy Portátil com Docker e Dokploy',
      descricao: 'Aplicações empacotadas em contêineres Docker multi-stage, com orquestração transparente via Dokploy, healthchecks automáticos (/api/health) e autodeploy integrado por webhooks.'
    },
    {
      icon: ShieldCheck,
      titulo: 'Conformidade com LRF e Tribunais de Contas',
      descricao: 'Sistemas projetados para cumprir as regras do Tribunal de Contas dos Municípios (TCM/TCE), Lei de Responsabilidade Fiscal, prazos do e-SIC e padrões do Portal da Transparência.'
    },
    {
      icon: Sparkles,
      titulo: 'Experiência Cidadã e Operacional Superior',
      descricao: 'Interfaces limpas, ágeis e intuitivas tanto no smartphone do munícipe quanto no computador do servidor, eliminando filas físicas e acelerando a rotina administrativa.'
    }
  ];

  return (
    <section id="diferenciais" className="relative py-24 border-t border-white/[0.08] bg-[#090b0e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-white/[0.04] border border-white/[0.08] text-blue-400 mb-3">
            <Cpu className="w-3.5 h-3.5" />
            <span>Padrão de Engenharia Ultimate</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
            Por que governos e organizações escolhem a Ultimate.
          </h2>
          <p className="mt-4 text-base text-slate-300">
            A união entre engenharia rigorosa, segurança da informação e profundo conhecimento dos processos administrativos públicos e privados.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pilares.map((p, index) => {
            const Icon = p.icon;
            return (
              <div
                key={index}
                className="glass-card rounded-2xl p-6 space-y-3 relative overflow-hidden"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white pt-1">
                  {p.titulo}
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  {p.descricao}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
