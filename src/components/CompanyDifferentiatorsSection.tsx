import { Cable, ClipboardList, KeyRound, PackageCheck } from 'lucide-react';

const PRINCIPLES = [
  {
    icon: ClipboardList,
    title: 'O fluxo vem da equipe',
    description: 'Mapeamos quem recebe, analisa e decide. A partir disso, definimos formulários, responsabilidades e etapas do sistema.',
  },
  {
    icon: Cable,
    title: 'Integrações com propósito',
    description: 'As Escolinhas fazem parte do portal municipal. Tramita e Progressão Funcional também se conectam quando a rotina do RH envolve a tramitação de documentos.',
  },
  {
    icon: KeyRound,
    title: 'Acesso conforme a função',
    description: 'Separamos o que o cidadão consulta do que a equipe precisa tratar. Perfis e históricos são definidos conforme os dados e as responsabilidades do sistema.',
  },
  {
    icon: PackageCheck,
    title: 'Implantação acompanhada',
    description: 'Planejamos migração, treinamento e suporte com a equipe que vai operar o sistema.',
  },
];

export default function CompanyDifferentiatorsSection() {
  return (
    <section id="diferenciais" className="production-section">
      <div className="landing-shell landing-section">
        <header className="landing-section-heading">
          <div>
            <p className="landing-kicker">Como produzimos</p>
            <h2>O sistema acompanha o trabalho da equipe.</h2>
          </div>
          <p>Da rotina no balcão à operação depois da implantação, cada decisão de produto parte de quem vai usar o sistema.</p>
        </header>
        <dl className="production-grid">
          {PRINCIPLES.map(({ icon: Icon, title, description }) => (
            <div key={title}>
              <Icon size={22} aria-hidden="true" />
              <dt>{title}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
