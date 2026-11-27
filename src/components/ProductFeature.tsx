import Link from 'next/link';
import { ArrowUpRight, BookOpen, Files, GraduationCap, UsersRound } from 'lucide-react';
import { SOLUCOES } from '@/data/solucoes';

const STORIES = [
  { slug: 'tramita', icon: Files, tone: '#e8b04a', title: 'Do protocolo ao despacho.', stages: ['Solicitação', 'Análise', 'Despacho'] },
  { slug: 'progressao', icon: GraduationCap, tone: '#7fc29b', title: 'Da ficha funcional à decisão.', stages: ['Documentos', 'RH', 'Comissão'] },
  { slug: 'fila-creche', icon: UsersRound, tone: '#b49be0', title: 'Da inscrição à vaga.', stages: ['Inscrição', 'Classificação', 'Convocação'] },
  { slug: 'diario-oficial', icon: BookOpen, tone: '#7aa7d6', title: 'Da edição à consulta pública.', stages: ['Edição', 'Publicação', 'Consulta'] },
];

export default function ProductFeature() {
  return (
    <section id="solucoes-destaque" className="landing-shell landing-section">
      <header className="landing-section-heading">
        <div>
          <p className="landing-kicker">Sistemas em destaque</p>
          <h2>Cada rotina tem um caminho.</h2>
        </div>
        <p>Quatro exemplos de como um pedido avança, de quem recebe até quem precisa do resultado.</p>
      </header>
      <div className="feature-grid">
        {STORIES.map(({ slug, icon: Icon, tone, title, stages }) => {
          const product = SOLUCOES.find((item) => item.slug === slug);
          if (!product) return null;

          return (
            <article className="feature-story" key={slug}>
              <div className="feature-label">
                <span style={{ backgroundColor: tone }}><Icon size={19} aria-hidden="true" /></span>
                <h3><Link href={`/solucoes/${slug}`} className="landing-text-link">{product.nome} <ArrowUpRight size={16} /></Link></h3>
              </div>
              <p className="feature-title">{title}</p>
              <p className="feature-description">{product.descricaoCurta}</p>
              <ol className="feature-stages">
                {stages.map((stage) => <li key={stage}>{stage}</li>)}
              </ol>
            </article>
          );
        })}
      </div>
    </section>
  );
}
