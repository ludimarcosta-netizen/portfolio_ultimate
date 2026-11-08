import React from 'react';
import Reveal from '@/components/Reveal';

const PILARES = [
  {
    titulo: 'Código próprio',
    descricao:
      'TypeScript, Python e frameworks consolidados (Next.js, Fastify, Django). Nada de template genérico: cada sistema nasce do processo real do cliente.',
  },
  {
    titulo: 'Dados íntegros',
    descricao:
      'PostgreSQL com migrations versionadas, instâncias isoladas e histórico de alterações com autor e IP em cada transação.',
  },
  {
    titulo: 'LGPD de verdade',
    descricao:
      'Anonimização em consultas públicas, hash SHA-256 em documentos oficiais e senhas protegidas com scrypt.',
  },
  {
    titulo: 'Deploy portátil',
    descricao:
      'Docker multi-stage, orquestração via Dokploy, healthchecks e autodeploy por webhook. Sobe em qualquer servidor.',
  },
  {
    titulo: 'Conformidade fiscal',
    descricao:
      'Pensado para TCM/TCE, Lei de Responsabilidade Fiscal, prazos do e-SIC e padrões do Portal da Transparência.',
  },
  {
    titulo: 'Uso simples',
    descricao:
      'Interfaces rápidas no celular do munícipe e no computador do servidor, sem fila física e sem treinamento longo.',
  },
];

export default function CompanyDifferentiatorsSection() {
  return (
    <section id="diferenciais" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
      <Reveal className="max-w-3xl">
        <p className="eyebrow">Como trabalhamos</p>
        <h2 className="h-section mt-5">Por que governos e empresas escolhem a Ultimate.</h2>
        <p className="lead mt-5 max-w-xl">
          Engenharia rigorosa, segurança da informação e conhecimento dos processos da administração pública.
        </p>
      </Reveal>

      <div className="mt-16 grid border-t border-line md:grid-cols-2 lg:grid-cols-3">
        {PILARES.map((p, i) => (
          <Reveal
            key={p.titulo}
            index={i % 3}
            className="border-b border-line py-8 md:pr-8 lg:[&:not(:nth-child(3n+1))]:pl-8 lg:[&:not(:nth-child(3n))]:border-r"
          >
            <p className="font-mono text-xs text-muted">
              {String(i + 1).padStart(2, '0')} / {String(PILARES.length).padStart(2, '0')}
            </p>
            <h3 className="mt-4 text-xl font-medium tracking-tight">{p.titulo}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.descricao}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
