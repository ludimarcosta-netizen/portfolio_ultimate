'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowDownRight, ArrowRight, ArrowUpRight, CalendarDays, FileText, FolderOpen, GraduationCap, Library, UsersRound } from 'lucide-react';

const PRODUCTS = [
  {
    slug: 'tramita',
    name: 'Tramita',
    icon: FolderOpen,
    title: 'Alvará de construção',
    steps: ['Requerimento recebido', 'Análise pela Secretaria de Obras', 'Despacho ao solicitante'],
  },
  {
    slug: 'gerenciamento-turmas',
    name: 'Escolinhas',
    icon: UsersRound,
    title: 'Matrícula em uma turma',
    steps: ['Modalidade no portal municipal', 'Matrícula conferida pela secretaria', 'Frequência registrada pelo professor'],
  },
  {
    slug: 'progressao',
    name: 'Progressão',
    icon: GraduationCap,
    title: 'Pedido de progressão funcional',
    steps: ['Ficha e documentos vinculados', 'Requisitos conferidos pelo RH', 'Processo encaminhado à comissão'],
  },
  {
    slug: 'diario-oficial',
    name: 'Diário Oficial',
    icon: FileText,
    title: 'Publicação de um ato',
    steps: ['Ato incluído na edição', 'Edição assinada e publicada', 'PDF disponível para consulta'],
  },
  {
    slug: 'memorias-chapadao',
    name: 'Memórias',
    icon: Library,
    title: 'Pesquisa no acervo histórico',
    steps: ['Tema escolhido no acervo', 'Registros na linha do tempo', 'Capítulo aberto para leitura'],
  },
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const product = PRODUCTS[active];

  return (
    <section className="landing-hero">
      <div className="landing-shell hero-composition">
        <div className="hero-copy">
          <p className="landing-kicker"><span /> Produtora de sistemas</p>
          <h1>Sistemas para <em>fazer a cidade funcionar.</em></h1>
          <p className="hero-description">
            Desenvolvemos software para o dia a dia das prefeituras. Do pedido que chega pelo portal ao trabalho de quem atende, analisa e decide.
          </p>
          <div className="hero-actions">
            <Link href="#catalogo" className="btn-primary">Conhecer as 13 soluções <ArrowDownRight size={17} /></Link>
            <Link href="/contato" className="landing-text-link">Solicitar demonstração <ArrowUpRight size={16} /></Link>
          </div>
        </div>

        <div className="hero-explorer">
          <div className="hero-board">
            <div className="hero-board-grid" aria-hidden="true" />
            <div className="hero-board-orbit" aria-hidden="true" />
            <div className="hero-board-label"><CalendarDays size={14} aria-hidden="true" /> Rotinas municipais</div>
            <div className="hero-paper-back" aria-hidden="true" />
            <div className="hero-paper">
              <div id="hero-workflow" className="hero-workflow" aria-live="polite" aria-atomic="true">
                {PRODUCTS.map((item, index) => (
                  <div key={item.slug} className="hero-workflow-pane" data-active={active === index} aria-hidden={active !== index}>
                    <p className="workflow-product"><item.icon size={17} aria-hidden="true" /> {item.name}</p>
                    <h2>{item.title}</h2>
                    <ol>
                      {item.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  </div>
                ))}
              </div>
            </div>
            <div className="hero-board-footer">
              <span>Fluxo ilustrativo</span>
              <Link href={`/solucoes/${product.slug}`} className="landing-text-link">
                Explorar <span className="sr-only">{product.name}</span> <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          <div className="hero-select" role="group" aria-label="Escolher rotina municipal">
            {PRODUCTS.map((item, index) => (
              <button key={item.slug} type="button" aria-controls="hero-workflow" aria-pressed={active === index} onClick={() => setActive(index)}>
                {item.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
