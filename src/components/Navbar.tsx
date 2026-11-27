'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import ThemeToggle from './ThemeToggle';
import { Menu, X } from 'lucide-react';

const LINKS = [
  { href: '/#solucoes-destaque', label: 'Sistemas' },
  { href: '/solucoes', label: 'Catálogo' },
  { href: '/#diferenciais', label: 'Diferenciais' },
  { href: '/sobre', label: 'A empresa' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      <div
        className={`mx-auto flex h-16 max-w-7xl items-center justify-between px-5 transition-colors duration-300 sm:px-8 ${
          scrolled || open ? 'bg-bg/80 backdrop-blur-md' : ''
        }`}
      >
        <Link href="/" className="relative block h-8 w-36" aria-label="Ultimate Soluções e Tecnologia">
          <Image
            src="/brand/ultimate-logo-light.png"
            alt="Ultimate Soluções e Tecnologia Ltda."
            fill
            className="brand-logo object-contain object-left"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Principal">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="rounded-full px-4 py-2 text-sm text-muted transition-colors hover:bg-white/[0.06] hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/contato"
            className="hidden h-9 items-center rounded-full bg-ink px-4 text-sm font-medium text-bg transition-colors hover:bg-white sm:inline-flex"
          >
            Fale conosco
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="grid h-9 w-9 place-items-center rounded-full bg-surface-2 text-ink md:hidden"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={open}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="bg-bg/95 px-5 pb-6 pt-2 backdrop-blur-md md:hidden">
          <nav className="flex flex-col" aria-label="Menu móvel">
            {[...LINKS, { href: '/contato', label: 'Contato' }].map((l) => (
              <Link
                key={l.href + l.label}
                href={l.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-4 text-lg font-medium tracking-tight"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
