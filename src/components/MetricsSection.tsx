'use client';

import React, { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { SOLUCOES } from '@/data/solucoes';

const METRICS = [
  { value: SOLUCOES.length, suffix: '', label: 'sistemas no portfólio' },
  { value: 101, suffix: '', label: 'serviços municipais mapeados' },
  { value: 215, suffix: '', label: 'turmas com chamada digital' },
  { value: 2396, suffix: '', label: 'munícipes atendidos nas turmas' },
];

function CountUp({ to, run }: { to: number; run: boolean }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!run) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    const start = performance.now();
    const dur = reduced ? 1 : 1600;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, to]);

  return <>{n.toLocaleString('pt-BR')}</>;
}

export default function MetricsSection() {
  const { ref, inView } = useInView<HTMLDivElement>(true, 0.4);

  return (
    <section className="border-t border-line">
      <div ref={ref} className="mx-auto grid max-w-6xl grid-cols-2 px-5 sm:px-8 lg:grid-cols-4">
        {METRICS.map((m, i) => (
          <div
            key={m.label}
            className={`py-12 md:py-16 ${i % 2 === 1 ? 'pl-6 lg:pl-8' : ''} ${i > 1 ? 'border-t border-line lg:border-t-0' : ''} ${
              i > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''
            }`}
          >
            <p className="display text-[clamp(2.5rem,5.5vw,4.5rem)] tabular-nums">
              <CountUp to={m.value} run={inView} />
              {m.suffix}
            </p>
            <p className="mt-3 max-w-[14rem] text-sm text-muted">{m.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
