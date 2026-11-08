import React from 'react';
import { LayoutGrid, Users, ClipboardCheck, FileHeart, QrCode, Trophy, MapPin, Check, X, ChevronLeft } from 'lucide-react';
import { AppShell, Avatar, Badge, Card, Kpi, type NavItem } from './primitives';

const ACCENT = '#e2622b';

const NAV: NavItem[] = [
  { icon: LayoutGrid, label: 'Visão geral' },
  { icon: Trophy, label: 'Turmas', count: 215 },
  { icon: Users, label: 'Alunos' },
  { icon: ClipboardCheck, label: 'Frequência' },
  { icon: FileHeart, label: 'Laudos médicos', count: 9 },
  { icon: QrCode, label: 'Carteirinhas' },
];

const TURMAS = [
  { nome: 'Futsal Sub-11', local: 'Ginásio Central', horario: 'Seg e Qua · 14h', alunos: 24, vagas: 25, freq: 92 },
  { nome: 'Vôlei Feminino Sub-15', local: 'Ginásio Bairro Sul', horario: 'Ter e Qui · 16h', alunos: 18, vagas: 20, freq: 88 },
  { nome: 'Judô Iniciante', local: 'Centro Esportivo', horario: 'Seg e Qua · 18h', alunos: 20, vagas: 20, freq: 95 },
  { nome: 'Balé Infantil', local: 'Centro Cultural', horario: 'Ter e Qui · 9h', alunos: 16, vagas: 18, freq: 90 },
  { nome: 'Atletismo Sub-13', local: 'Pista Municipal', horario: 'Sex · 15h', alunos: 22, vagas: 30, freq: 74 },
  { nome: 'Xadrez Escolar', local: 'Biblioteca Pública', horario: 'Qua · 10h', alunos: 14, vagas: 16, freq: 97 },
];

const CHAMADA: [string, boolean, string][] = [
  ['Arthur Lima', true, '#2563eb'],
  ['Beatriz Costa', true, '#db2777'],
  ['Caio Fernandes', false, '#16a34a'],
  ['Davi Moreira', true, '#9333ea'],
  ['Eduarda Pires', true, '#ea580c'],
  ['Felipe Santos', true, '#0891b2'],
  ['Gabriel Souza', true, '#4f46e5'],
];

/** Tela – Turmas no computador e chamada pelo celular do professor. */
export function TurmasPainel() {
  return (
    <div className="relative h-full w-full">
      <AppShell
        accent={ACCENT}
        product="Esporte e Cultura"
        logo={<Trophy className="h-[18px] w-[18px]" />}
        nav={NAV}
        active={1}
        title="Turmas"
        subtitle="19 modalidades · 1.511 alunos ativos · 132 na lista de espera"
        user={{ name: 'Rodrigo Teles', role: 'Coordenador de Esportes', color: ACCENT }}
      >
        <div className="grid w-[700px] grid-cols-3 gap-3">
          <Kpi label="Frequência média" value="89%" accent={ACCENT} />
          <Kpi label="Chamadas hoje" value="42" hint="de 47 turmas" />
          <Kpi label="Vagas liberadas" value="11" hint="por faltas seguidas" />
        </div>
        <div className="mt-4 grid w-[700px] grid-cols-2 gap-3">
          {TURMAS.map((t) => (
            <Card key={t.nome} className="p-4">
              <div className="flex items-start justify-between">
                <p className="text-[14.5px] font-semibold">{t.nome}</p>
                <Badge tone={t.freq >= 85 ? 'green' : 'amber'}>{t.freq}%</Badge>
              </div>
              <p className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[#6b7280]">
                <MapPin className="h-3.5 w-3.5" />
                {t.local} · {t.horario}
              </p>
              <div className="mt-3 flex items-center gap-3">
                <div className="h-1.5 flex-1 rounded-full bg-[#eef0f3]">
                  <div className="h-full rounded-full" style={{ width: `${(t.alunos / t.vagas) * 100}%`, background: ACCENT }} />
                </div>
                <span className="text-[12px] text-[#6b7280]">
                  {t.alunos}/{t.vagas}
                </span>
              </div>
            </Card>
          ))}
        </div>
      </AppShell>

      {/* Celular do professor */}
      <div className="absolute bottom-[-40px] right-[40px] h-[640px] w-[310px] rounded-[44px] bg-[#111] p-[10px] shadow-[0_30px_70px_rgba(0,0,0,0.35)]">
        <div className="relative flex h-full flex-col overflow-hidden rounded-[35px] bg-white text-left text-[#1d2433]">
          <div className="absolute left-1/2 top-2 h-[22px] w-[90px] -translate-x-1/2 rounded-full bg-[#111]" />
          <div className="px-5 pb-4 pt-11 text-white" style={{ background: ACCENT }}>
            <p className="flex items-center gap-1 text-[12px] opacity-90">
              <ChevronLeft className="h-4 w-4" /> Minhas turmas
            </p>
            <p className="mt-2 text-[19px] font-semibold leading-tight">Futsal Sub-11</p>
            <p className="text-[12px] opacity-90">Chamada de hoje · 14:05</p>
          </div>
          <div className="flex items-center justify-between border-b border-[#eef0f3] px-5 py-3 text-[12.5px]">
            <span className="font-semibold">22 presentes</span>
            <span className="text-[#6b7280]">2 faltas</span>
          </div>
          <ul className="flex-1">
            {CHAMADA.map(([nome, presente, cor]) => (
              <li key={nome} className="flex items-center gap-3 border-b border-[#f3f4f6] px-5 py-[11px]">
                <Avatar name={nome} color={cor} size={30} />
                <span className="flex-1 text-[13.5px] font-medium">{nome}</span>
                <span
                  className="grid h-7 w-7 place-items-center rounded-full"
                  style={presente ? { background: '#e7f6ec', color: '#1f7a43' } : { background: '#fde8e8', color: '#b42323' }}
                >
                  {presente ? <Check className="h-4 w-4" strokeWidth={3} /> : <X className="h-4 w-4" strokeWidth={3} />}
                </span>
              </li>
            ))}
          </ul>
          <div className="p-4">
            <span className="flex h-11 items-center justify-center rounded-[12px] text-[14px] font-semibold text-white" style={{ background: ACCENT }}>
              Salvar chamada
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
