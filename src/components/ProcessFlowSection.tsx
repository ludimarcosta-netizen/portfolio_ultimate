'use client';

import { useState } from 'react';
import { ArrowRight, ArrowUpRight, BookOpen, FileText, FolderInput, PenLine } from 'lucide-react';
import Link from 'next/link';

const STEPS = [
  { name: 'Solicitação', owner: 'Portal Municipal', icon: FolderInput, title: 'O cidadão abre o pedido.', detail: 'Pelo portal, a pessoa encontra as orientações do serviço, reúne a documentação e protocola o pedido de alvará.', href: '/solucoes/site-institucional' },
  { name: 'Análise', owner: 'Tramita', icon: FileText, title: 'A secretaria confere os documentos.', detail: 'A equipe recebe o protocolo na fila de trabalho, confere os arquivos e junta o parecer técnico ao histórico.', href: '/solucoes/tramita' },
  { name: 'Assinatura', owner: 'Tramita', icon: PenLine, title: 'O responsável assina o despacho.', detail: 'A decisão fica vinculada ao processo. A equipe pode consultar o despacho e acompanhar o andamento pelo histórico.', href: '/solucoes/tramita' },
  { name: 'Publicação', owner: 'Diário Oficial', icon: BookOpen, title: 'O ato fica disponível para consulta.', detail: 'Quando o ato exige publicação, entra em uma edição do Diário Oficial. Qualquer pessoa pode localizar a edição e baixar o PDF.', href: '/solucoes/diario-oficial' },
];

export default function ProcessFlowSection() {
  const [current, setCurrent] = useState(0);
  const step = STEPS[current];

  return (
    <section className="process-section">
      <div className="landing-shell landing-section">
        <header className="landing-section-heading">
          <div>
            <p className="landing-kicker">Jornada ilustrativa</p>
            <h2>Do alvará à publicação.</h2>
          </div>
          <p>Acompanhe um exemplo de como o portal, o Tramita e o Diário Oficial participam da mesma rotina.</p>
        </header>

        <div className="process-board">
          <div className="process-controls" role="group" aria-label="Etapas do processo de alvará">
            {STEPS.map(({ name, icon: Icon }, index) => (
              <button key={name} type="button" aria-controls="process-detail" aria-pressed={current === index} onClick={() => setCurrent(index)}>
                <Icon size={19} aria-hidden="true" /> {name}
              </button>
            ))}
          </div>
          <div className="process-detail">
            <div id="process-detail" className="process-panes" aria-live="polite" aria-atomic="true">
              {STEPS.map((item, index) => (
                <div key={item.name} className="process-pane" data-active={current === index} aria-hidden={current !== index}>
                  <p className="landing-kicker">{item.owner}</p>
                  <h3>{item.title}</h3>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
            <div className="process-actions">
              <Link href={step.href} className="landing-text-link">Conhecer {step.owner} <ArrowUpRight size={16} /></Link>
              <button type="button" className="btn-secondary" onClick={() => setCurrent((current + 1) % STEPS.length)}>
                {current < STEPS.length - 1 ? 'Próxima etapa' : 'Voltar ao início'} <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
