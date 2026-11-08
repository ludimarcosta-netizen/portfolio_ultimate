import React, { type ReactNode } from 'react';
import { Bell, Search, type LucideIcon } from 'lucide-react';

/** Tamanho de referência de cada tela (renderizada como um "print" e escalada). */
export const SCREEN_W = 1280;
export const SCREEN_H = 800;

export type Tone = 'green' | 'amber' | 'red' | 'blue' | 'gray' | 'violet';

const TONES: Record<Tone, string> = {
  green: 'bg-[#e7f6ec] text-[#1f7a43]',
  amber: 'bg-[#fdf2dc] text-[#9a6200]',
  red: 'bg-[#fde8e8] text-[#b42323]',
  blue: 'bg-[#e6effb] text-[#1f5fa8]',
  gray: 'bg-[#eef0f3] text-[#4b5563]',
  violet: 'bg-[#efeafc] text-[#5b3db8]',
};

export function Badge({ tone = 'gray', children }: { tone?: Tone; children: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-[3px] text-[12px] font-medium ${TONES[tone]}`}>
      {children}
    </span>
  );
}

export function Dot({ color }: { color: string }) {
  return <span className="inline-block h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />;
}

export function Avatar({ name, color, size = 32 }: { name: string; color: string; size?: number }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('');
  return (
    <span
      className="grid shrink-0 place-items-center rounded-full font-semibold text-white"
      style={{ background: color, width: size, height: size, fontSize: size * 0.38 }}
    >
      {initials}
    </span>
  );
}

export function Card({
  title,
  action,
  children,
  className = '',
}: {
  title?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-[14px] border border-[#e6e8ec] bg-white ${className}`}>
      {title && (
        <div className="flex items-center justify-between border-b border-[#eef0f3] px-5 py-3.5">
          <p className="text-[14px] font-semibold text-[#1d2433]">{title}</p>
          {action && <div className="text-[13px] text-[#6b7280]">{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}

export function Kpi({
  label,
  value,
  hint,
  accent,
}: {
  label: string;
  value: string;
  hint?: ReactNode;
  accent?: string;
}) {
  return (
    <div className="rounded-[14px] border border-[#e6e8ec] bg-white px-5 py-4">
      <p className="text-[13px] text-[#6b7280]">{label}</p>
      <p className="mt-1.5 text-[30px] font-semibold leading-none tracking-[-0.03em] text-[#1d2433]" style={accent ? { color: accent } : undefined}>
        {value}
      </p>
      {hint && <p className="mt-2 text-[12px] text-[#6b7280]">{hint}</p>}
    </div>
  );
}

export function Button({
  children,
  accent,
  variant = 'solid',
}: {
  children: ReactNode;
  accent: string;
  variant?: 'solid' | 'ghost';
}) {
  return variant === 'solid' ? (
    <span className="inline-flex h-9 items-center gap-2 rounded-[9px] px-4 text-[13px] font-semibold text-white" style={{ background: accent }}>
      {children}
    </span>
  ) : (
    <span className="inline-flex h-9 items-center gap-2 rounded-[9px] border border-[#dfe2e7] bg-white px-4 text-[13px] font-medium text-[#1d2433]">
      {children}
    </span>
  );
}

export interface NavItem {
  icon: LucideIcon;
  label: string;
  count?: number;
}

/** Moldura padrão de aplicação web: barra lateral, topo e área de conteúdo. */
export function AppShell({
  accent,
  product,
  logo,
  logoBg,
  nav,
  active,
  title,
  subtitle,
  actions,
  user,
  children,
}: {
  accent: string;
  product: string;
  logo: ReactNode;
  logoBg?: string;
  nav: NavItem[];
  active: number;
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  user: { name: string; role: string; color: string };
  children: ReactNode;
}) {
  return (
    <div className="flex h-full w-full bg-[#f5f6f8] text-left font-sans text-[#1d2433] antialiased">
      <aside className="flex w-[232px] shrink-0 flex-col border-r border-[#e6e8ec] bg-white px-4 py-5">
        <div className="flex items-center gap-2.5 px-2">
          <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-[10px] text-white" style={{ background: logoBg ?? accent }}>
            {logo}
          </span>
          <div className="leading-tight">
            <p className="text-[15px] font-semibold tracking-[-0.01em]">{product}</p>
            <p className="text-[11px] text-[#6b7280]">Prefeitura Municipal</p>
          </div>
        </div>
        <nav className="mt-7 flex flex-col gap-0.5">
          {nav.map((n, i) => {
            const on = i === active;
            const Icon = n.icon;
            return (
              <span
                key={n.label}
                className={`flex items-center gap-3 rounded-[9px] px-3 py-2 text-[13.5px] ${on ? 'font-semibold' : 'text-[#4b5563]'}`}
                style={on ? { background: `${accent}14`, color: accent } : undefined}
              >
                <Icon className="h-[17px] w-[17px]" strokeWidth={on ? 2.2 : 1.8} />
                <span className="flex-1">{n.label}</span>
                {n.count !== undefined && (
                  <span
                    className="rounded-full px-2 text-[11px] font-semibold"
                    style={on ? { background: accent, color: '#fff' } : { background: '#eef0f3', color: '#4b5563' }}
                  >
                    {n.count}
                  </span>
                )}
              </span>
            );
          })}
        </nav>
        <div className="mt-auto flex items-center gap-2.5 rounded-[10px] border border-[#eef0f3] p-2.5">
          <Avatar name={user.name} color={user.color} />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[13px] font-semibold">{user.name}</p>
            <p className="truncate text-[11px] text-[#6b7280]">{user.role}</p>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-[60px] shrink-0 items-center gap-4 border-b border-[#e6e8ec] bg-white px-7">
          <div className="flex h-9 w-[340px] items-center gap-2 rounded-[9px] bg-[#f3f4f6] px-3 text-[13px] text-[#9aa1ad]">
            <Search className="h-4 w-4" />
            Buscar processos, pessoas ou documentos
            <span className="ml-auto rounded border border-[#dfe2e7] bg-white px-1.5 text-[11px]">Ctrl K</span>
          </div>
          <span className="relative ml-auto grid h-9 w-9 place-items-center rounded-[9px] text-[#4b5563]">
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white" style={{ background: accent }} />
          </span>
        </header>

        <main className="min-h-0 flex-1 overflow-hidden px-7 py-6">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <h1 className="text-[24px] font-semibold tracking-[-0.025em]">{title}</h1>
              {subtitle && <p className="mt-1 text-[13.5px] text-[#6b7280]">{subtitle}</p>}
            </div>
            {actions && <div className="flex items-center gap-2">{actions}</div>}
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}

/** QR Code ilustrativo determinístico (não codifica dados reais). */
export function QrMock({ size = 120, seed = 7 }: { size?: number; seed?: number }) {
  const n = 25;
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  const finder = (x: number, y: number) => {
    const inBox = (ox: number, oy: number) => x >= ox && x < ox + 7 && y >= oy && y < oy + 7;
    for (const [ox, oy] of [
      [0, 0],
      [n - 7, 0],
      [0, n - 7],
    ]) {
      if (inBox(ox, oy)) {
        const dx = x - ox;
        const dy = y - oy;
        return dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4) ? 1 : 0;
      }
    }
    return -1;
  };
  const cells: React.ReactElement[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const f = finder(x, y);
      const on = f === -1 ? rand() > 0.52 : f === 1;
      if (on) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />);
    }
  }
  return (
    <svg width={size} height={size} viewBox={`-1 -1 ${n + 2} ${n + 2}`} className="rounded-md bg-white" aria-hidden="true">
      <g fill="#1d2433">{cells}</g>
    </svg>
  );
}

/** Linhas de texto de documento (simula parágrafos). */
export function TextLines({ lines, widths = [100, 96, 98, 72] }: { lines: number; widths?: number[] }) {
  return (
    <div className="flex flex-col gap-[7px]">
      {Array.from({ length: lines }).map((_, i) => (
        <span key={i} className="h-[6px] rounded-full bg-[#e3e6eb]" style={{ width: `${widths[i % widths.length]}%` }} />
      ))}
    </div>
  );
}
