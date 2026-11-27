import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '@/components/Reveal';

const SEGMENTS = [
  {
    tone: '#e8b04a',
    eyebrow: 'Gestão interna',
    title: 'Prefeituras e autarquias',
    text: 'Tramitação, RH, procuradoria e acompanhamento de obras.',
    href: '/solucoes',
  },
  {
    tone: '#7aa7d6',
    eyebrow: 'Transparência',
    title: 'Atos e portais públicos',
    text: 'Diário Oficial com ICP-Brasil e site institucional com Portal da Transparência.',
    href: '/solucoes/diario-oficial',
  },
  {
    tone: '#7fc29b',
    eyebrow: 'Cidadão',
    title: 'Serviços na palma da mão',
    text: 'Fila de creche, agendamento, turmas e acervo histórico para o munícipe.',
    href: '/solucoes',
  },
];

export default function SegmentsCtaSection() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 md:py-32">
        <Reveal className="max-w-3xl">
          <h2 className="h-section">Escolha por onde começar.</h2>
          <p className="lead mt-5 max-w-xl">
            Implantação acompanhada, dados migrados e equipe treinada. Você começa por um sistema e cresce no seu ritmo.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {SEGMENTS.map((s, i) => (
            <Reveal key={s.title} index={i}>
              <Link
                href={s.href}
                className="group flex min-h-[360px] flex-col rounded-[20px] p-7 text-[#141414] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]"
                style={{ background: s.tone }}
              >
                <p className="font-mono text-[11px] uppercase tracking-[0.04em] opacity-70">{s.eyebrow}</p>
                <h3 className="mt-auto text-[28px] font-medium leading-[1.05] tracking-[-0.04em]">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-snug opacity-75">{s.text}</p>
                <span className="mt-7 inline-flex h-10 w-fit items-center gap-1.5 rounded-full bg-[#141414] px-4 text-sm font-medium text-ink">
                  Ver sistemas
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-4">
          <div className="sheen-border flex flex-col items-start justify-between gap-6 p-8 md:flex-row md:items-center md:p-10">
            <div>
              <p className="text-2xl font-medium tracking-[-0.04em] md:text-3xl">Quer ver funcionando na sua cidade?</p>
              <p className="mt-2 text-muted">Conte como sua equipe trabalha. Apresentamos os sistemas e discutimos a implantação.</p>
            </div>
            <Link href="/contato" className="btn-primary shrink-0">
              Agendar demonstração
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
