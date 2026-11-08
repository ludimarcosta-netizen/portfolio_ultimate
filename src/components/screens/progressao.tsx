import React from 'react';
import Image from 'next/image';
import { LayoutGrid, Users, FileStack, Scale, GraduationCap, FileOutput, CalendarClock, Download, Check, Award } from 'lucide-react';
import { AppShell, Avatar, Badge, Button, Card, Kpi, type NavItem } from './primitives';

const ACCENT = '#1747a6';
const GREEN = '#16a36a';

const NAV: NavItem[] = [
  { icon: LayoutGrid, label: 'Painel de prazos' },
  { icon: FileStack, label: 'Processos', count: 37 },
  { icon: Users, label: 'Servidores' },
  { icon: GraduationCap, label: 'Títulos e cursos' },
  { icon: Scale, label: 'Impacto LRF' },
  { icon: FileOutput, label: 'Portarias' },
];

const USER = { name: 'Lia Campos', role: 'Recursos Humanos', color: '#1747a6' };

const Logo = <Image src="/brand/icone-progressao.png" alt="" width={30} height={30} />;

function Shell(props: { active: number; title: string; subtitle?: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return <AppShell accent={ACCENT} product="Progressão" logo={Logo} logoBg="#ffffff" nav={NAV} user={USER} {...props} />;
}

const PRAZOS = [
  { nome: 'Fernanda Rocha', cargo: 'Professora P-II', etapa: 'Parecer jurídico', dias: 104, c: '#c2410c' },
  { nome: 'Marcos Vieira', cargo: 'Enfermeiro', etapa: 'Comissão de avaliação', dias: 88, c: '#7c5cc4' },
  { nome: 'Patrícia Gomes', cargo: 'Agente administrativa', etapa: 'Análise de títulos', dias: 61, c: '#0e6e80' },
  { nome: 'Rafael Duarte', cargo: 'Engenheiro civil', etapa: 'Homologação', dias: 112, c: '#2e6b1f' },
  { nome: 'Sônia Martins', cargo: 'Técnica de enfermagem', etapa: 'Autuação do RH', dias: 23, c: '#c27a12' },
  { nome: 'Diego Araújo', cargo: 'Professor P-I', etapa: 'Análise de títulos', dias: 47, c: '#1747a6' },
];

function semaforo(d: number) {
  if (d >= 100) return { cor: '#dc2626', label: 'Crítico', tone: 'red' as const };
  if (d >= 75) return { cor: '#d97706', label: 'Atenção', tone: 'amber' as const };
  return { cor: GREEN, label: 'No prazo', tone: 'green' as const };
}

/** Tela 1 – Semáforo dos 120 dias legais. */
export function ProgressaoPrazos() {
  return (
    <Shell
      active={0}
      title="Painel de prazos"
      subtitle="Prazo legal de 120 dias por processo · feriados municipais já descontados"
      actions={
        <Button accent={ACCENT}>
          <CalendarClock className="h-4 w-4" /> Agenda da comissão
        </Button>
      }
    >
      <div className="grid grid-cols-4 gap-4">
        <Kpi label="Processos ativos" value="37" hint="14 concluídos no mês" />
        <Kpi label="No prazo" value="28" accent={GREEN} hint="até 75 dias" />
        <Kpi label="Atenção" value="6" accent="#d97706" hint="75 a 100 dias" />
        <Kpi label="Crítico" value="3" accent="#dc2626" hint="acima de 100 dias" />
      </div>

      <Card className="mt-4" title="Processos por prazo" action="Mais urgentes primeiro">
        <ul>
          {[...PRAZOS].sort((a, b) => b.dias - a.dias).map((p) => {
            const s = semaforo(p.dias);
            return (
              <li key={p.nome} className="grid grid-cols-[250px_190px_1fr_110px] items-center gap-5 border-b border-[#f0f1f4] px-5 py-[13px] last:border-0">
                <div className="flex items-center gap-3">
                  <Avatar name={p.nome} color={p.c} size={32} />
                  <div className="leading-tight">
                    <p className="text-[13.5px] font-semibold">{p.nome}</p>
                    <p className="text-[12px] text-[#6b7280]">{p.cargo}</p>
                  </div>
                </div>
                <span className="text-[13px] text-[#4b5563]">{p.etapa}</span>
                <div>
                  <div className="flex justify-between text-[12px]">
                    <span className="font-semibold" style={{ color: s.cor }}>
                      {p.dias} dias
                    </span>
                    <span className="text-[#9aa1ad]">120</span>
                  </div>
                  <div className="mt-1.5 h-2 rounded-full bg-[#eef0f3]">
                    <div className="h-full rounded-full" style={{ width: `${(p.dias / 120) * 100}%`, background: s.cor }} />
                  </div>
                </div>
                <span className="justify-self-end">
                  <Badge tone={s.tone}>{s.label}</Badge>
                </span>
              </li>
            );
          })}
        </ul>
      </Card>
    </Shell>
  );
}

/** Tela 2 – Ficha funcional com linha do tempo da carreira. */
export function ProgressaoFicha() {
  const niveis = ['A', 'B', 'C', 'D', 'E', 'F'];
  return (
    <Shell
      active={2}
      title="Fernanda Rocha"
      subtitle="Professora P-II · matrícula 004.218 · posse em 03/02/2014"
      actions={
        <Button accent={ACCENT} variant="ghost">
          <Download className="h-4 w-4" /> Ficha completa
        </Button>
      }
    >
      <div className="grid grid-cols-[1fr_330px] gap-4">
        <div className="flex flex-col gap-4">
          <Card title="Evolução na carreira" action="Plano de Cargos · Lei 1.902/2019">
            <div className="px-6 pb-6 pt-5">
              <div className="flex items-end gap-3">
                {niveis.map((n, i) => {
                  const done = i < 3;
                  const atual = i === 3;
                  return (
                    <div key={n} className="flex flex-1 flex-col items-center gap-2">
                      <span className="text-[12px] font-medium text-[#4b5563]">
                        {['R$ 3.840', 'R$ 4.032', 'R$ 4.234', 'R$ 4.445', 'R$ 4.668', 'R$ 4.901'][i]}
                      </span>
                      <span
                        className="w-full rounded-t-[7px]"
                        style={{
                          height: 36 + i * 16,
                          background: done ? ACCENT : atual ? `repeating-linear-gradient(135deg, ${GREEN}, ${GREEN} 6px, #3fbf87 6px, #3fbf87 12px)` : '#e3e8f3',
                        }}
                      />
                      <span className={`text-[13px] ${atual ? 'font-semibold' : 'text-[#6b7280]'}`} style={atual ? { color: GREEN } : undefined}>
                        Nível {n}
                      </span>
                    </div>
                  );
                })}
              </div>
              <p className="mt-3 rounded-[10px] bg-[#ecf8f2] px-4 py-2 text-[13px] text-[#14704a]">
                Elegível para o nível D: interstício de 3 anos cumprido e 180h de cursos validadas.
              </p>
            </div>
          </Card>
          <Card title="Linha do tempo">
            <ul className="px-6 py-4">
              {[
                ['03/02/2014', 'Posse no cargo de Professora P-I', 'gray'],
                ['20/05/2020', 'Progressão vertical para P-II (especialização)', 'violet'],
                ['18/04/2023', 'Progressão horizontal para o nível C', 'blue'],
                ['Hoje', 'Processo 2026/118 em parecer jurídico', 'amber'],
              ].map(([d, t, tone]) => (
                <li key={d} className="flex items-center gap-4 border-b border-[#f0f1f4] py-2.5 last:border-0">
                  <span className="w-[86px] font-mono text-[12px] text-[#6b7280]">{d}</span>
                  <Badge tone={tone as 'gray'}>{tone === 'amber' ? 'Em curso' : 'Concluído'}</Badge>
                  <span className="text-[13.5px]">{t}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <div className="flex flex-col gap-4">
          <Card className="p-5">
            <div className="flex items-center gap-4">
              <Avatar name="Fernanda Rocha" color="#c2410c" size={56} />
              <div>
                <p className="text-[16px] font-semibold">Fernanda Rocha</p>
                <p className="text-[12.5px] text-[#6b7280]">E. M. Pioneiros · 40h</p>
              </div>
            </div>
            <dl className="mt-5 grid grid-cols-2 gap-y-3 text-[13px]">
              {[
                ['Vínculo', 'Efetivo'],
                ['Tempo', '12 anos'],
                ['Faltas (5 anos)', '2'],
                ['Avaliação', '9,4'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[12px] text-[#6b7280]">{k}</dt>
                  <dd className="font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </Card>
          <Card title="Títulos validados" action="180 h">
            <ul className="px-5 py-3 text-[13px]">
              {[
                ['Especialização em Alfabetização', '360 h'],
                ['Educação Inclusiva', '80 h'],
                ['BNCC na prática', '60 h'],
                ['Tecnologias na sala de aula', '40 h'],
              ].map(([t, h]) => (
                <li key={t} className="flex items-center gap-2.5 border-b border-[#f0f1f4] py-2.5 last:border-0">
                  <Award className="h-4 w-4 shrink-0" style={{ color: ACCENT }} />
                  <span className="flex-1">{t}</span>
                  <span className="text-[12px] text-[#6b7280]">{h}</span>
                  <Check className="h-4 w-4 text-[#16a36a]" />
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </Shell>
  );
}

/** Tela 3 – Impacto na folha e limite da LRF. */
export function ProgressaoLrf() {
  const meses = ['Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez*', 'Jan*'];
  const valores = [47.2, 47.6, 47.9, 48.3, 48.6, 49.1, 49.8, 50.4];
  const max = 56;
  const toY = (v: number) => 230 - ((v - 44) / (max - 44)) * 220;
  return (
    <Shell active={4} title="Impacto na LRF" subtitle="Despesa com pessoal sobre a receita corrente líquida · projeção com as progressões em análise">
      <div className="grid grid-cols-3 gap-4">
        <Kpi label="Índice atual" value="49,1%" accent={ACCENT} hint="limite prudencial 51,3%" />
        <Kpi label="Com progressões previstas" value="50,4%" hint="+R$ 38.420/mês" />
        <Kpi label="Margem até o alerta" value="0,9 p.p." accent={GREEN} hint="dentro do limite" />
      </div>

      <Card className="mt-4" title="Projeção mensal" action="* projeção">
        <div className="px-6 pb-5 pt-4">
          <svg viewBox="0 0 960 250" className="h-[260px] w-full">
            {[46, 48, 50, 52, 54].map((g) => (
              <g key={g}>
                <line x1="40" x2="960" y1={toY(g)} y2={toY(g)} stroke="#eef0f3" />
                <text x="0" y={toY(g) + 4} fontSize="12" fill="#9aa1ad">
                  {g}%
                </text>
              </g>
            ))}
            <line x1="40" x2="960" y1={toY(54)} y2={toY(54)} stroke="#dc2626" strokeDasharray="6 5" />
            <text x="955" y={toY(54) - 8} fontSize="12" fill="#dc2626" textAnchor="end">
              Limite máximo 54%
            </text>
            <line x1="40" x2="960" y1={toY(51.3)} y2={toY(51.3)} stroke="#d97706" strokeDasharray="6 5" />
            <text x="955" y={toY(51.3) - 8} fontSize="12" fill="#d97706" textAnchor="end">
              Limite prudencial 51,3%
            </text>
            {valores.map((v, i) => {
              const x = 80 + i * 115;
              const proj = i >= 6;
              return (
                <g key={i}>
                  <rect x={x - 26} y={toY(v)} width="52" height={230 - toY(v)} rx="7" fill={proj ? '#bcd0f2' : ACCENT} />
                  <text x={x} y={toY(v) - 8} fontSize="12" textAnchor="middle" fill="#1d2433" fontWeight="600">
                    {v.toLocaleString('pt-BR')}%
                  </text>
                  <text x={x} y="248" fontSize="12" textAnchor="middle" fill="#6b7280">
                    {meses[i]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-3 gap-4 text-[13px]">
        {[
          ['Educação', '22 processos', '+R$ 21.300'],
          ['Saúde', '9 processos', '+R$ 11.870'],
          ['Administração', '6 processos', '+R$ 5.250'],
        ].map(([s, n, v]) => (
          <Card key={s} className="flex items-center justify-between px-5 py-3.5">
            <div>
              <p className="font-semibold">{s}</p>
              <p className="text-[12px] text-[#6b7280]">{n}</p>
            </div>
            <span className="font-semibold" style={{ color: ACCENT }}>
              {v}
            </span>
          </Card>
        ))}
      </div>
    </Shell>
  );
}
