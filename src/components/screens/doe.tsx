import React from 'react';
import {
  Newspaper,
  Columns3,
  Hash,
  BookOpen,
  Search,
  Settings,
  Plus,
  ShieldCheck,
  Download,
  Share2,
  ZoomIn,
  CalendarDays,
  Landmark,
} from 'lucide-react';
import { AppShell, Avatar, Badge, Button, Card, TextLines, type NavItem, type Tone } from './primitives';

const ACCENT = '#0e6e80';

const NAV: NavItem[] = [
  { icon: Columns3, label: 'Fluxo editorial', count: 17 },
  { icon: Newspaper, label: 'Edições' },
  { icon: Hash, label: 'Numeração de atos' },
  { icon: BookOpen, label: 'Leitor público' },
  { icon: Search, label: 'Consulta' },
  { icon: Settings, label: 'Configurações' },
];

const USER = { name: 'Juliana Prado', role: 'Editora do DOE', color: '#0e6e80' };

function Shell(props: { active: number; title: string; subtitle?: string; actions?: React.ReactNode; children: React.ReactNode }) {
  return (
    <AppShell
      accent={ACCENT}
      product="Diário Oficial"
      logo={<Landmark className="h-[18px] w-[18px]" />}
      nav={NAV}
      user={USER}
      {...props}
    />
  );
}

const COLUNAS: { nome: string; tone: Tone; atos: { tipo: string; titulo: string; setor: string; who: string; c: string }[] }[] = [
  {
    nome: 'Rascunho',
    tone: 'gray',
    atos: [
      { tipo: 'Portaria', titulo: 'Nomeia comissão de avaliação funcional', setor: 'RH', who: 'Lia Campos', c: '#7c5cc4' },
      { tipo: 'Extrato', titulo: 'Contrato 088/2026 – merenda escolar', setor: 'Licitações', who: 'Rui Prates', c: '#c27a12' },
    ],
  },
  {
    nome: 'Revisão jurídica',
    tone: 'amber',
    atos: [
      { tipo: 'Decreto', titulo: 'Regulamenta o programa Bairro Limpo', setor: 'Gabinete', who: 'Dr. Hélio', c: '#2e6b1f' },
      { tipo: 'Lei', titulo: 'Institui o Dia Municipal do Pioneiro', setor: 'Câmara', who: 'Dr. Hélio', c: '#2e6b1f' },
      { tipo: 'Edital', titulo: 'Pregão eletrônico 014/2026 – pavimentação', setor: 'Licitações', who: 'Rui Prates', c: '#c27a12' },
    ],
  },
  {
    nome: 'Aprovado',
    tone: 'blue',
    atos: [
      { tipo: 'Decreto', titulo: 'Abre crédito adicional suplementar', setor: 'Finanças', who: 'Ana Ribeiro', c: '#0e6e80' },
      { tipo: 'Portaria', titulo: 'Concede progressão a 14 servidores', setor: 'RH', who: 'Lia Campos', c: '#7c5cc4' },
    ],
  },
  {
    nome: 'Edição 1.285',
    tone: 'green',
    atos: [
      { tipo: 'Lei', titulo: 'Lei nº 2.114 – Plano Municipal de Cultura', setor: 'Câmara', who: 'Juliana Prado', c: '#0e6e80' },
      { tipo: 'Decreto', titulo: 'Decreto nº 1.284 – horário de expediente', setor: 'Gabinete', who: 'Juliana Prado', c: '#0e6e80' },
      { tipo: 'Aviso', titulo: 'Audiência pública da LDO 2027', setor: 'Finanças', who: 'Juliana Prado', c: '#0e6e80' },
    ],
  },
];

/** Tela 1 – Quadro editorial com aprovação em etapas. */
export function DoeEditorial() {
  return (
    <Shell
      active={0}
      title="Fluxo editorial"
      subtitle="Edição 1.285 fecha hoje às 17h · 3 atos já diagramados"
      actions={
        <>
          <Button accent={ACCENT} variant="ghost">
            <CalendarDays className="h-4 w-4" /> Calendário
          </Button>
          <Button accent={ACCENT}>
            <Plus className="h-4 w-4" /> Novo ato
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-4 gap-4">
        {COLUNAS.map((col) => (
          <div key={col.nome} className="rounded-[14px] bg-[#eceef2] p-3">
            <div className="mb-3 flex items-center justify-between px-1">
              <Badge tone={col.tone}>{col.nome}</Badge>
              <span className="text-[12px] text-[#6b7280]">{col.atos.length}</span>
            </div>
            <div className="flex flex-col gap-2.5">
              {col.atos.map((a) => (
                <div key={a.titulo} className="rounded-[11px] border border-[#e6e8ec] bg-white p-3.5 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.04em]" style={{ color: ACCENT }}>
                    {a.tipo}
                  </p>
                  <p className="mt-1 text-[13.5px] font-medium leading-snug">{a.titulo}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-[12px] text-[#6b7280]">{a.setor}</span>
                    <Avatar name={a.who} color={a.c} size={22} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

/** Tela 2 – Edição publicada no leitor, com certificação ICP-Brasil. */
export function DoeLeitor() {
  return (
    <Shell
      active={3}
      title="Edição nº 1.284"
      subtitle="Publicada em 06/11/2026 · 24 páginas · 31 atos"
      actions={
        <>
          <Button accent={ACCENT} variant="ghost">
            <Share2 className="h-4 w-4" /> Compartilhar
          </Button>
          <Button accent={ACCENT}>
            <Download className="h-4 w-4" /> Baixar PDF
          </Button>
        </>
      }
    >
      <div className="grid grid-cols-[230px_1fr_230px] gap-4">
        <Card title="Sumário">
          <ul className="px-3 py-2 text-[13px]">
            {[
              ['Gabinete do Prefeito', 4],
              ['Leis', 2],
              ['Decretos', 6],
              ['Portarias', 9],
              ['Licitações', 7],
              ['Saúde', 2],
              ['Educação', 1],
            ].map(([s, n], i) => (
              <li
                key={s as string}
                className="flex items-center justify-between rounded-[8px] px-2.5 py-2"
                style={i === 2 ? { background: `${ACCENT}14`, color: ACCENT, fontWeight: 600 } : undefined}
              >
                <span>{s}</span>
                <span className="text-[12px] text-[#9aa1ad]">{n}</span>
              </li>
            ))}
          </ul>
        </Card>

        <div className="h-[600px] overflow-hidden rounded-[6px] border border-[#e6e8ec] bg-white px-10 pt-8 shadow-[0_8px_30px_rgba(16,24,40,0.08)]">
          <div className="flex items-center gap-4 border-b-2 pb-4" style={{ borderColor: ACCENT }}>
            <span className="grid h-12 w-12 place-items-center rounded-full" style={{ background: `${ACCENT}1a`, color: ACCENT }}>
              <Landmark className="h-6 w-6" />
            </span>
            <div className="flex-1">
              <p className="whitespace-nowrap font-serif text-[19px] font-bold tracking-[-0.01em]">DIÁRIO OFICIAL ELETRÔNICO</p>
              <p className="text-[11.5px] text-[#6b7280]">Prefeitura Municipal · Ano VI · Edição nº 1.284 · 06 de novembro de 2026</p>
            </div>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-7">
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[0.06em]" style={{ color: ACCENT }}>
                Decretos
              </p>
              <p className="mt-2 font-serif text-[14px] font-bold leading-snug">DECRETO Nº 1.284, DE 05 DE NOVEMBRO DE 2026</p>
              <p className="mt-1 text-[11.5px] italic text-[#6b7280]">Dispõe sobre o horário de expediente nas repartições públicas municipais.</p>
              <div className="mt-3">
                <TextLines lines={9} />
              </div>
              <p className="mt-5 font-serif text-[14px] font-bold leading-snug">DECRETO Nº 1.285, DE 05 DE NOVEMBRO DE 2026</p>
              <p className="mt-1 text-[11.5px] italic text-[#6b7280]">Abre crédito adicional suplementar no orçamento vigente.</p>
              <div className="mt-3">
                <TextLines lines={7} widths={[100, 94, 97, 88, 60]} />
              </div>
            </div>
            <div>
              <div className="rounded-[4px] bg-[#fff8db] px-2 py-1">
                <p className="font-serif text-[14px] font-bold leading-snug">LEI Nº 2.114, DE 04 DE NOVEMBRO DE 2026</p>
              </div>
              <p className="mt-1 text-[11.5px] italic text-[#6b7280]">Institui o Plano Municipal de Cultura e dá outras providências.</p>
              <div className="mt-3">
                <TextLines lines={12} widths={[100, 97, 92, 99, 70]} />
              </div>
              <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.06em]" style={{ color: ACCENT }}>
                Portarias
              </p>
              <div className="mt-2">
                <TextLines lines={5} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <Card className="p-5">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#e7f6ec] text-[#1f7a43]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <p className="mt-3 text-[14px] font-semibold">Assinado digitalmente</p>
            <p className="mt-1 text-[12.5px] leading-snug text-[#6b7280]">Certificado ICP-Brasil A3 · Prefeitura Municipal · válido até 2028</p>
            <p className="mt-3 font-mono text-[11px] text-[#9aa1ad]">06/11/2026 07:00:02</p>
          </Card>
          <Card title="Leitura">
            <div className="flex items-center justify-between px-5 py-3.5 text-[13px] text-[#4b5563]">
              <ZoomIn className="h-4 w-4" />
              <span>Página 3 de 24</span>
              <span className="font-medium" style={{ color: ACCENT }}>
                100%
              </span>
            </div>
          </Card>
          <Card title="Mais lidos">
            <ul className="px-5 py-3 text-[12.5px] leading-snug">
              <li className="border-b border-[#f0f1f4] py-2">Edital do concurso público 001/2026</li>
              <li className="border-b border-[#f0f1f4] py-2">Lei nº 2.114 – Plano de Cultura</li>
              <li className="py-2">Resultado do pregão 012/2026</li>
            </ul>
          </Card>
        </div>
      </div>
    </Shell>
  );
}

/** Tela 3 – Consulta pública com busca textual instantânea. */
export function DoeBusca() {
  const resultados = [
    { tipo: 'Edital', titulo: 'Pregão eletrônico nº 014/2026 – pavimentação asfáltica', ed: '1.284', data: '06/11/2026', trecho: 'objeto o registro de preços para pavimentação asfáltica de vias urbanas' },
    { tipo: 'Extrato', titulo: 'Extrato do contrato nº 071/2026 – pavimentação Bairro Sul', ed: '1.271', data: '18/10/2026', trecho: 'decorrente do pregão eletrônico nº 009/2026, para execução de pavimentação' },
    { tipo: 'Aviso', titulo: 'Resultado do pregão eletrônico nº 012/2026', ed: '1.266', data: '10/10/2026', trecho: 'adjudica o objeto do pregão eletrônico à empresa vencedora do lote 2' },
    { tipo: 'Decreto', titulo: 'Decreto nº 1.240 – regulamenta o pregão eletrônico', ed: '1.198', data: '02/07/2026', trecho: 'regulamenta, no âmbito municipal, a modalidade de pregão eletrônico' },
  ];
  return (
    <Shell active={4} title="Consulta pública" subtitle="Todas as edições desde 2021, pesquisáveis por qualquer cidadão">
      <div className="flex h-12 items-center gap-3 rounded-[12px] border-2 bg-white px-4 text-[15px]" style={{ borderColor: ACCENT }}>
        <Search className="h-5 w-5" style={{ color: ACCENT }} />
        <span className="font-medium">pregão eletrônico pavimentação</span>
        <span className="ml-1 h-5 w-px animate-pulse bg-[#1d2433]" />
        <span className="ml-auto text-[13px] text-[#6b7280]">38 resultados em 0,04 s</span>
      </div>
      <div className="mt-4 flex gap-2">
        {['Todos os tipos', 'Editais', 'Extratos', 'Decretos', '2026', 'Licitações'].map((f, i) => (
          <span
            key={f}
            className="rounded-full border px-3.5 py-1.5 text-[12.5px]"
            style={i === 0 ? { background: ACCENT, color: '#fff', borderColor: ACCENT } : { borderColor: '#dfe2e7', background: '#fff' }}
          >
            {f}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-3">
        {resultados.map((r) => (
          <Card key={r.titulo} className="px-5 py-4">
            <div className="flex items-center gap-3">
              <Badge tone="blue">{r.tipo}</Badge>
              <span className="text-[12px] text-[#6b7280]">
                Edição {r.ed} · {r.data}
              </span>
            </div>
            <p className="mt-2 text-[15px] font-semibold">{r.titulo}</p>
            <p className="mt-1 text-[13px] text-[#4b5563]">
              …{r.trecho.split(/(pregão eletrônico|pavimentação)/).map((part, i) =>
                /pregão eletrônico|pavimentação/.test(part) ? (
                  <mark key={i} className="rounded-[3px] bg-[#fff1b8] px-0.5 text-[#1d2433]">
                    {part}
                  </mark>
                ) : (
                  <React.Fragment key={i}>{part}</React.Fragment>
                ),
              )}
              …
            </p>
          </Card>
        ))}
      </div>
    </Shell>
  );
}
