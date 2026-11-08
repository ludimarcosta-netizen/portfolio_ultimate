import React from 'react';
import Image from 'next/image';
import { BookOpen, Type, Moon, Share2, Images } from 'lucide-react';

const GREEN = '#1c4639';

const CAPITULOS = [
  'Os primeiros desbravadores',
  'As primeiras lavouras',
  'A chegada da energia',
  'Chapadão em 1986',
  'A emancipação política',
  'Escolas e igrejas',
  'Personagens marcantes',
];

/** Tela – Leitor editorial do acervo histórico, com foto real do acervo. */
export function MemoriasLeitor() {
  return (
    <div className="flex h-full w-full bg-[#f6f2ea] text-left text-[#2a2420] antialiased">
      <aside className="flex w-[270px] shrink-0 flex-col px-7 py-8 text-[#efe9dc]" style={{ background: GREEN }}>
        <p className="flex items-center gap-2 text-[12px] uppercase tracking-[0.14em] opacity-70">
          <BookOpen className="h-4 w-4" /> Acervo histórico
        </p>
        <p className="mt-3 font-serif text-[28px] font-semibold leading-[1.05]">Memórias da cidade</p>
        <p className="mt-6 text-[11px] uppercase tracking-[0.14em] opacity-60">Capítulos</p>
        <ol className="mt-3 flex flex-col gap-1">
          {CAPITULOS.map((c, i) => (
            <li
              key={c}
              className={`flex gap-3 rounded-[8px] px-3 py-2 text-[13.5px] ${i === 3 ? 'bg-white/10 font-semibold' : 'opacity-75'}`}
            >
              <span className="font-mono text-[12px] opacity-60">{String(i + 1).padStart(2, '0')}</span>
              {c}
            </li>
          ))}
        </ol>
        <div className="mt-auto rounded-[12px] bg-white/[0.07] p-4 text-[12.5px] leading-snug opacity-90">
          <p className="flex items-center gap-2 font-semibold">
            <Images className="h-4 w-4" /> 214 fotografias
          </p>
          <p className="mt-1 opacity-75">doadas por famílias pioneiras e digitalizadas em alta resolução</p>
        </div>
      </aside>

      <main className="flex-1 overflow-hidden px-16 py-9">
        <div className="flex items-center justify-between text-[13px] text-[#7a6f63]">
          <span>Capítulo 4 de 20 · leitura de 6 min</span>
          <span className="flex items-center gap-4">
            <Type className="h-4 w-4" />
            <Moon className="h-4 w-4" />
            <Share2 className="h-4 w-4" />
          </span>
        </div>
        <h1 className="mt-5 max-w-[720px] font-serif text-[46px] font-semibold leading-[1.02] tracking-[-0.02em]">
          Chapadão em 1986: a cidade que nasceu no meio do cerrado
        </h1>
        <div className="relative mt-6 h-[330px] overflow-hidden rounded-[6px]">
          <Image src="/screenshots/memorias-acervo.jpg" alt="" fill sizes="900px" className="object-cover object-[50%_40%]" />
        </div>
        <p className="mt-2 text-[12px] italic text-[#7a6f63]">Vista aérea da cidade em abril de 1986 · Acervo da Prefeitura</p>
        <p className="mt-5 max-w-[760px] font-serif text-[17px] leading-[1.6]">
          <span className="float-left mr-2 mt-1 font-serif text-[52px] font-semibold leading-[0.8]" style={{ color: GREEN }}>
            N
          </span>
          a foto aérea de 1986 ainda se contam as casas uma a uma. As ruas de terra vermelha cortavam as primeiras quadras, e o
          armazém de grãos já anunciava a vocação agrícola que transformaria o lugar.
        </p>
      </main>
    </div>
  );
}
