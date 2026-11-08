'use client';

import React, { useEffect, useState } from 'react';
import { Check, QrCode } from 'lucide-react';
import Reveal from '@/components/Reveal';
import { useInView } from '@/hooks/useInView';

type Step =
  | { kind: 'msg'; who: string; role: string; tone: string; time: string; text: string }
  | { kind: 'event'; text: string }
  | { kind: 'approval' };

const STEPS: Step[] = [
  { kind: 'msg', who: 'Maria', role: 'Cidadã', tone: '#b49be0', time: '08:12', text: 'Enviei o pedido de alvará de construção pelo portal.' },
  { kind: 'event', text: 'Tramita encaminhou o protocolo 2026/0412 para a Secretaria de Obras' },
  { kind: 'msg', who: 'Carlos', role: 'Obras', tone: '#e8b04a', time: '09:40', text: 'Projeto conferido. Anexei o parecer técnico.' },
  { kind: 'event', text: 'Prazo legal: 3 de 15 dias usados' },
  { kind: 'msg', who: 'Ana', role: 'Gabinete', tone: '#7aa7d6', time: '10:05', text: 'Despacho pronto. Prefeito, pode assinar?' },
  { kind: 'approval' },
  { kind: 'event', text: 'Publicado no Diário Oficial · edição 1.284' },
];

const STEP_MS = 1100;

export default function ProcessFlowSection() {
  const { ref, inView } = useInView<HTMLDivElement>(false, 0.35);
  const [shown, setShown] = useState(0);
  const [signed, setSigned] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const approvalIdx = STEPS.findIndex((s) => s.kind === 'approval');
    let delay = STEP_MS;
    let next: () => void = () => setShown((n) => n + 1);

    if (shown === approvalIdx + 1 && !signed) {
      delay = 1400;
      next = () => setSigned(true);
    } else if (shown >= STEPS.length) {
      delay = 4200;
      next = () => {
        setShown(0);
        setSigned(false);
      };
    }
    const t = window.setTimeout(next, delay);
    return () => window.clearTimeout(t);
  }, [inView, shown, signed]);

  const approvalIdx = STEPS.findIndex((s) => s.kind === 'approval');
  const visible = STEPS.slice(0, signed ? shown : Math.min(shown, approvalIdx + 1));

  return (
    <section className="border-t border-line">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-24 sm:px-8 md:py-32 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow">Na prática</p>
          <h2 className="h-section mt-5">Do pedido do cidadão ao Diário Oficial, sem papel.</h2>
          <p className="lead mt-5">
            Os sistemas da Ultimate conversam entre si. O protocolo nasce no portal, passa pelas secretarias com prazo
            controlado, é assinado com QR Code e publicado automaticamente.
          </p>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-6">
            {[
              ['Tramita', 'protocolo'],
              ['Assinatura', 'QR Code'],
              ['DOE', 'publicação'],
            ].map(([a, b]) => (
              <div key={a}>
                <dt className="text-[15px] font-medium tracking-tight">{a}</dt>
                <dd className="text-sm text-muted">{b}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal index={1} className="lg:col-span-7">
          <div ref={ref} className="overflow-hidden rounded-[20px] border border-line bg-frame">
            <div className="flex items-center justify-between border-b border-line bg-surface px-5 py-3.5">
              <p className="text-sm font-medium">
                <span className="text-muted">#</span> alvara-2026-0412
              </p>
              <p className="flex items-center gap-2 text-xs text-muted">
                <span className="live-dot h-1.5 w-1.5 rounded-full bg-[#7fc29b]" />
                Ao vivo
              </p>
            </div>

            <div className="flex h-[440px] flex-col justify-end gap-4 overflow-hidden p-5 sm:p-6" aria-live="polite">
              {visible.map((step, i) => {
                if (step.kind === 'event') {
                  return (
                    <p key={i} className="msg-in flex items-center gap-2 pl-12 text-xs text-muted">
                      <span className="h-px w-4 bg-line" />
                      {step.text}
                    </p>
                  );
                }
                if (step.kind === 'approval') {
                  return (
                    <div key={i} className="msg-in ml-12 rounded-2xl border border-line bg-surface p-4">
                      <p className="eyebrow">Aprovação</p>
                      <p className="mt-1.5 text-[15px] font-medium">Assinar o despacho do alvará?</p>
                      <div className="mt-3 flex items-center gap-3">
                        <span
                          className={`inline-flex h-9 items-center gap-2 rounded-full px-4 text-sm font-medium transition-all duration-500 ${
                            signed ? 'bg-[#7fc29b] text-[#141414]' : 'bg-ink text-bg'
                          }`}
                        >
                          {signed ? <Check className="h-4 w-4" /> : null}
                          {signed ? 'Assinado' : 'Assinar'}
                        </span>
                        {signed && (
                          <span className="msg-in inline-flex items-center gap-1.5 text-xs text-muted">
                            <QrCode className="h-3.5 w-3.5" /> SHA-256 · QR Code gerado
                          </span>
                        )}
                      </div>
                    </div>
                  );
                }
                return (
                  <div key={i} className="msg-in flex gap-3">
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] text-sm font-semibold text-[#141414]"
                      style={{ background: step.tone }}
                    >
                      {step.who[0]}
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm">
                        <span className="font-medium">{step.who}</span>
                        <span className="ml-2 text-xs text-muted">
                          {step.role} · {step.time}
                        </span>
                      </p>
                      <p className="mt-0.5 text-[15px] leading-snug text-ink/90">{step.text}</p>
                    </div>
                  </div>
                );
              })}
              {inView && shown < STEPS.length && (
                <p className="typing flex gap-1 pl-12 text-muted" aria-hidden="true">
                  <span>●</span>
                  <span>●</span>
                  <span>●</span>
                </p>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
