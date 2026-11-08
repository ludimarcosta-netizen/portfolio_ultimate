import React from 'react';
import Image from 'next/image';
import {
  Inbox,
  FileSearch,
  PenLine,
  FolderArchive,
  LayoutGrid,
  Network,
  BarChart3,
  Plus,
  Filter,
  Paperclip,
  Check,
  ShieldCheck,
  Send,
  CornerUpLeft,
  FileText,
} from 'lucide-react';
import { AppShell, Avatar, Badge, Button, Card, Dot, Kpi, QrMock, type NavItem, type Tone } from './primitives';

const ACCENT = '#2e6b1f';

const NAV: NavItem[] = [
  { icon: LayoutGrid, label: 'Central de ações' },
  { icon: Inbox, label: 'Caixa de entrada', count: 48 },
  { icon: FileSearch, label: 'Em análise', count: 23 },
  { icon: PenLine, label: 'Para assinar', count: 12 },
  { icon: FolderArchive, label: 'Arquivados' },
  { icon: Network, label: 'Organograma' },
  { icon: BarChart3, label: 'Relatórios' },
];

const USER = { name: 'Ana Ribeiro', role: 'Gabinete do Prefeito', color: '#2e6b1f' };

const Logo = <Image src="/brand/tramita-icon.png" alt="" width={30} height={30} />;

function Shell(props: { active: number; title: string; subtitle?: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return <AppShell accent={ACCENT} product="Tramita" logo={Logo} logoBg="#ffffff" nav={NAV} user={USER} {...props} />;
}

const PROCESSOS: { n: string; assunto: string; quem: string; setor: string; prazo: string; prazoTone: string; status: string; tone: Tone }[] = [
  { n: '2026/0412', assunto: 'Alvará de construção residencial', quem: 'Maria Souza', setor: 'Obras', prazo: '12 dias', prazoTone: '#1f7a43', status: 'Em análise', tone: 'blue' },
  { n: '2026/0409', assunto: 'Licença sanitária – padaria', quem: 'J. Alves ME', setor: 'Vigilância', prazo: '2 dias', prazoTone: '#b42323', status: 'Prazo vencendo', tone: 'red' },
  { n: '2026/0405', assunto: 'Ofício – convênio de transporte escolar', quem: 'Sec. Educação', setor: 'Gabinete', prazo: '6 dias', prazoTone: '#9a6200', status: 'Para assinar', tone: 'amber' },
  { n: '2026/0398', assunto: 'Certidão negativa de débitos', quem: 'Carlos Lima', setor: 'Tributos', prazo: '9 dias', prazoTone: '#1f7a43', status: 'Entrada', tone: 'gray' },
  { n: '2026/0391', assunto: 'Recurso de multa de trânsito', quem: 'Paulo Nunes', setor: 'Jurídico', prazo: '4 dias', prazoTone: '#9a6200', status: 'Em análise', tone: 'blue' },
  { n: '2026/0387', assunto: 'Poda de árvore em via pública', quem: 'Rosa Teixeira', setor: 'Meio Ambiente', prazo: '—', prazoTone: '#6b7280', status: 'Finalizado', tone: 'green' },
];

/** Tela 1 – Central de ações: KPIs e fila priorizada. */
export function TramitaDashboard() {
  const bars = [32, 41, 28, 52, 47, 38, 61];
  return (
    <Shell
      active={0}
      title="Central de ações"
      subtitle="Gabinete do Prefeito · atualizado agora"
      actions={
        <>
          <Button accent={ACCENT} variant="ghost">
            <Filter className="h-4 w-4" /> Filtros
          </Button>
          <Button accent={ACCENT}>
            <Plus className="h-4 w-4" /> Novo processo
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-4 gap-4">
        <Kpi label="Caixa de entrada" value="48" hint={<span className="text-[#1f7a43]">+6 hoje</span>} />
        <Kpi label="Em análise" value="23" hint="tempo médio 3,2 dias" />
        <Kpi label="Aguardando assinatura" value="12" hint="8 podem ir em lote" />
        <Kpi label="Prazo vencendo" value="5" accent="#b42323" hint="nas próximas 48h" />
      </div>

      <div className="mt-4 grid grid-cols-[1fr_300px] gap-4">
        <Card title="Fila priorizada" action="Ordenar por prazo">
          <table className="w-full text-[13px]">
            <thead>
              <tr className="text-left text-[12px] text-[#6b7280]">
                <th className="px-5 py-2.5 font-medium">Processo</th>
                <th className="py-2.5 font-medium">Assunto</th>
                <th className="py-2.5 font-medium">Setor</th>
                <th className="py-2.5 font-medium">Prazo</th>
                <th className="py-2.5 pr-5 font-medium">Situação</th>
              </tr>
            </thead>
            <tbody>
              {PROCESSOS.map((p) => (
                <tr key={p.n} className="border-t border-[#f0f1f4]">
                  <td className="px-5 py-[11px] font-mono text-[12px] text-[#4b5563]">{p.n}</td>
                  <td className="py-[11px]">
                    <p className="font-medium">{p.assunto}</p>
                    <p className="text-[12px] text-[#6b7280]">{p.quem}</p>
                  </td>
                  <td className="py-[11px] text-[#4b5563]">{p.setor}</td>
                  <td className="py-[11px]">
                    <span className="inline-flex items-center gap-2 font-medium" style={{ color: p.prazoTone }}>
                      <Dot color={p.prazoTone} />
                      {p.prazo}
                    </span>
                  </td>
                  <td className="py-[11px] pr-5">
                    <Badge tone={p.tone}>{p.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div className="flex flex-col gap-4">
          <Card title="Processos concluídos" action="7 dias">
            <div className="flex h-[150px] items-end gap-3 px-5 pb-4 pt-5">
              {bars.map((b, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <span
                    className="w-full rounded-t-[5px]"
                    style={{ height: b * 1.6, background: i === bars.length - 1 ? ACCENT : '#cfe3c4' }}
                  />
                  <span className="text-[11px] text-[#9aa1ad]">{['S', 'T', 'Q', 'Q', 'S', 'S', 'D'][i]}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card title="Por secretaria">
            <div className="flex flex-col gap-3 px-5 py-4">
              {[
                ['Obras', 38, '#2e6b1f'],
                ['Tributos', 27, '#5c9a3f'],
                ['Saúde', 19, '#8fd462'],
                ['Jurídico', 11, '#c9e8b3'],
              ].map(([nome, v, c]) => (
                <div key={nome as string}>
                  <div className="flex justify-between text-[12.5px]">
                    <span>{nome}</span>
                    <span className="text-[#6b7280]">{v}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 rounded-full bg-[#eef0f3]">
                    <div className="h-full rounded-full" style={{ width: `${v}%`, background: c as string }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </Shell>
  );
}

const ETAPAS = ['Entrada', 'Em análise', 'Parecer', 'Para assinar', 'Finalizado'];

/** Tela 2 – Detalhe do processo com linha do tempo e máquina de estados. */
export function TramitaProcesso() {
  const atual = 2;
  return (
    <Shell
      active={2}
      title="Processo 2026/0412"
      subtitle="Alvará de construção residencial · aberto pelo portal do cidadão"
      actions={
        <>
          <Button accent={ACCENT} variant="ghost">
            <CornerUpLeft className="h-4 w-4" /> Devolver
          </Button>
          <Button accent={ACCENT}>
            <Send className="h-4 w-4" /> Despachar
          </Button>
        </>
      }
    >
      <Card className="px-6 py-5">
        <div className="flex items-center">
          {ETAPAS.map((e, i) => (
            <React.Fragment key={e}>
              <div className="flex items-center gap-2.5">
                <span
                  className="grid h-7 w-7 place-items-center rounded-full text-[12px] font-semibold"
                  style={
                    i < atual
                      ? { background: ACCENT, color: '#fff' }
                      : i === atual
                        ? { background: '#fff', color: ACCENT, boxShadow: `inset 0 0 0 2px ${ACCENT}` }
                        : { background: '#eef0f3', color: '#9aa1ad' }
                  }
                >
                  {i < atual ? <Check className="h-4 w-4" /> : i + 1}
                </span>
                <span className={`text-[13px] ${i <= atual ? 'font-semibold' : 'text-[#9aa1ad]'}`}>{e}</span>
              </div>
              {i < ETAPAS.length - 1 && (
                <span className="mx-4 h-[2px] flex-1 rounded-full" style={{ background: i < atual ? ACCENT : '#e6e8ec' }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </Card>

      <div className="mt-4 grid grid-cols-[1fr_320px] gap-4">
        <Card title="Tramitação" action="6 movimentações">
          <ol className="relative px-6 py-5">
            <span className="absolute bottom-8 left-[39px] top-8 w-px bg-[#e6e8ec]" />
            {[
              { who: 'Maria Souza', c: '#7c5cc4', when: '04/11 · 08:12', what: 'Abriu o pedido pelo portal do cidadão', extra: '3 anexos · projeto, ART, matrícula' },
              { who: 'Tramita', c: ACCENT, when: '04/11 · 08:12', what: 'Encaminhou automaticamente para Secretaria de Obras', extra: 'Regra do serviço 047 · prazo legal 15 dias' },
              { who: 'Carlos Mendes', c: '#c27a12', when: '05/11 · 09:40', what: 'Conferiu o projeto e anexou parecer técnico favorável', extra: 'parecer-tecnico-0412.pdf' },
              { who: 'Ana Ribeiro', c: '#2e6b1f', when: '06/11 · 10:05', what: 'Recebeu no gabinete para despacho do prefeito', extra: 'Visualizado por 3 pessoas' },
            ].map((t) => (
              <li key={t.when + t.who} className="relative mb-5 flex gap-4 last:mb-0">
                <Avatar name={t.who} color={t.c} size={30} />
                <div>
                  <p className="text-[13.5px]">
                    <span className="font-semibold">{t.who}</span> <span className="text-[#6b7280]">· {t.when}</span>
                  </p>
                  <p className="mt-0.5 text-[13.5px]">{t.what}</p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-[12px] text-[#6b7280]">
                    <Paperclip className="h-3.5 w-3.5" />
                    {t.extra}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Card>

        <div className="flex flex-col gap-4">
          <Card title="Dados do processo">
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 px-5 py-4 text-[13px]">
              {[
                ['Interessado', 'Maria Souza'],
                ['Serviço', '047 · Alvará'],
                ['Setor atual', 'Gabinete'],
                ['Prioridade', 'Normal'],
                ['Prazo legal', '15 dias'],
                ['Usado', '3 dias'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[12px] text-[#6b7280]">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mx-5 mb-5 h-2 rounded-full bg-[#eef0f3]">
              <div className="h-full w-[20%] rounded-full" style={{ background: ACCENT }} />
            </div>
          </Card>
          <Card title="Documentos">
            <ul className="px-5 py-3 text-[13px]">
              {['projeto-arquitetonico.pdf', 'art-responsavel.pdf', 'matricula-imovel.pdf', 'parecer-tecnico-0412.pdf'].map((d) => (
                <li key={d} className="flex items-center gap-2.5 border-b border-[#f0f1f4] py-2 last:border-0">
                  <FileText className="h-4 w-4 text-[#9aa1ad]" />
                  <span className="flex-1 truncate">{d}</span>
                  <ShieldCheck className="h-4 w-4 text-[#1f7a43]" />
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </Shell>
  );
}

/** Tela 3 – Assinatura em lote com hash e QR Code. */
export function TramitaAssinatura() {
  const docs = [
    ['Despacho', 'Alvará de construção · 2026/0412'],
    ['Ofício', 'Convênio de transporte escolar · 2026/0405'],
    ['Certidão', 'Negativa de débitos · 2026/0398'],
    ['Portaria', 'Designação de comissão · 2026/0377'],
    ['Despacho', 'Licença de evento · 2026/0371'],
    ['Ofício', 'Resposta ao Ministério Público · 2026/0366'],
    ['Despacho', 'Iluminação pública · 2026/0380'],
    ['Certidão', 'Tempo de serviço · 2026/0359'],
  ];
  return (
    <Shell active={3} title="Para assinar" subtitle="12 documentos aguardando sua assinatura">
      <div className="grid grid-cols-[1fr_360px] gap-4">
        <Card title={<span>8 selecionados</span>} action="Selecionar todos">
          <ul>
            {docs.map(([tipo, desc], i) => (
              <li key={desc} className="flex items-center gap-4 border-b border-[#f0f1f4] px-5 py-[13px] last:border-0">
                <span className="grid h-[18px] w-[18px] place-items-center rounded-[5px] text-white" style={{ background: ACCENT }}>
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                <Badge tone={tipo === 'Despacho' ? 'blue' : tipo === 'Ofício' ? 'violet' : tipo === 'Portaria' ? 'amber' : 'gray'}>{tipo}</Badge>
                <span className="flex-1 text-[13.5px] font-medium">{desc}</span>
                <span className="text-[12px] text-[#9aa1ad]">{2 + i} pág.</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="flex flex-col p-6">
          <p className="text-[13px] font-medium text-[#6b7280]">Assinatura eletrônica</p>
          <p className="mt-1 text-[22px] font-semibold tracking-[-0.02em]">8 documentos</p>
          <div className="mt-5 rounded-[12px] bg-[#f5f6f8] p-4 text-[12.5px]">
            <p className="text-[#6b7280]">Assinante</p>
            <p className="font-semibold">Ana Ribeiro · Chefe de Gabinete</p>
            <p className="mt-3 text-[#6b7280]">Hash do lote (SHA-256)</p>
            <p className="break-all font-mono text-[11.5px] leading-snug">9f2c4e1a7b03d58c62fa0e19b74d3c8a51e6f02b9d7a4c13e85f60b2d9a17c44</p>
          </div>
          <div className="mt-5 flex items-center gap-4">
            <QrMock size={104} seed={412} />
            <p className="text-[12.5px] leading-snug text-[#4b5563]">
              Cada documento recebe folha de validação com QR Code. Qualquer pessoa confere a autenticidade, sem login.
            </p>
          </div>
          <span
            className="mt-auto flex h-11 items-center justify-center gap-2 rounded-[10px] text-[14px] font-semibold text-white"
            style={{ background: ACCENT }}
          >
            <PenLine className="h-4 w-4" /> Assinar 8 documentos
          </span>
        </Card>
      </div>
    </Shell>
  );
}
