'use client';
import { useSyncExternalStore } from 'react';
import { Sun, Moon } from 'lucide-react';
function subscribe(callback: () => void) { window.addEventListener('themechange', callback); return () => window.removeEventListener('themechange', callback); }
export default function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, () => document.documentElement.dataset.theme === 'light', () => false);
  function toggle() {
    const theme = light ? 'dark' : 'light';
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('ultimate-theme', theme); } catch { /* Preference remains active for this visit. */ }
    window.dispatchEvent(new Event('themechange'));
  }
  return <button type="button" onClick={toggle} aria-label={light ? 'Ativar tema escuro' : 'Ativar tema claro'} className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink">{light ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}</button>;
}
