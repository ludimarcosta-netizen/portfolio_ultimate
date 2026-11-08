'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Menu, X, ArrowRight, ShieldCheck, Layers, Sparkles } from 'lucide-react';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-xl bg-[#090b0e]/85 border-b border-white/[0.08]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Lockup */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-10 w-36 sm:w-44 transition-transform group-hover:scale-[1.02]">
            <Image
              src="/brand/ultimate-logo-light.png"
              alt="Ultimate Soluções e Tecnologia Ltda."
              fill
              className="object-contain object-left"
              priority
            />
          </div>
          <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium tracking-wider uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20">
            GovTech & Enterprise
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link
            href="/#solucoes-destaque"
            className="hover:text-white transition-colors"
          >
            Sistemas
          </Link>
          <Link
            href="/solucoes"
            className="hover:text-white transition-colors flex items-center gap-1.5"
          >
            <Layers className="w-3.5 h-3.5 text-blue-400" />
            Catálogo Completo
          </Link>
          <Link
            href="/#diferenciais"
            className="hover:text-white transition-colors"
          >
            Diferenciais
          </Link>
          <Link
            href="/sobre"
            className="hover:text-white transition-colors"
          >
            A Empresa
          </Link>
          <Link
            href="/contato"
            className="hover:text-white transition-colors"
          >
            Contato
          </Link>
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/contato"
            className="btn-primary text-xs !py-2.5 !px-4"
          >
            <span>Fale com a Ultimate</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.05]"
          aria-label="Abrir menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0c0f14] border-b border-white/[0.08] px-4 pt-3 pb-6 space-y-3">
          <Link
            href="/#solucoes-destaque"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-200 hover:bg-white/[0.05]"
          >
            Sistemas em Destaque
          </Link>
          <Link
            href="/solucoes"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-200 hover:bg-white/[0.05]"
          >
            Catálogo de Soluções
          </Link>
          <Link
            href="/#diferenciais"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-200 hover:bg-white/[0.05]"
          >
            Diferenciais de Engenharia
          </Link>
          <Link
            href="/sobre"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-slate-200 hover:bg-white/[0.05]"
          >
            Sobre a Ultimate
          </Link>
          <Link
            href="/contato"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-base font-medium text-blue-400 hover:bg-white/[0.05]"
          >
            Fale com a Empresa
          </Link>
          <div className="pt-2">
            <Link
              href="/contato"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-primary w-full text-center justify-center text-sm"
            >
              Agendar Apresentação
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
