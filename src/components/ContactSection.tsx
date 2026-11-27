'use client';

import React, { useState } from 'react';
import { Mail, Building, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { SOLUCOES } from '@/data/solucoes';

export default function ContactSection({ initialSolution = 'todos' }: { initialSolution?: string }) {
  const [formData, setFormData] = useState({
    nome: '',
    organizacao: '',
    cargo: '',
    email: '',
    telefone: '',
    solucaoInteresse: SOLUCOES.find(item => item.slug === initialSolution)?.id ?? 'todos',
    mensagem: ''
  });

  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const solution = SOLUCOES.find(item => item.id === formData.solucaoInteresse)?.nome ?? 'Apresentação geral';
    const subject = `Demonstração — ${solution}`;
    const body = [
      `Nome: ${formData.nome}`, `Organização: ${formData.organizacao}`,
      `E-mail: ${formData.email}`, `Telefone: ${formData.telefone}`,
      `Solução: ${solution}`, '', formData.mensagem,
    ].join('\n');
    window.location.href = `mailto:contato@ultimatetecnologia.com.br?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setEnviado(true);
  };

  return (
    <section id="contato" className="relative py-24 border-t border-line bg-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Informações de Contato / Apresentação (5 Colunas) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="eyebrow inline-flex items-center gap-2 [&>svg]:hidden ">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Atendimento Comercial</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-white leading-tight">
              Qual rotina a sua equipe precisa resolver?
            </h2>

            <p className="text-base text-ink leading-relaxed">
              Conte como sua equipe trabalha hoje. Na demonstração, mostramos os sistemas que podem apoiar essa rotina e conversamos sobre a implantação.
            </p>

            <div className="pt-4 space-y-4">
              <div className="p-4 rounded-xl glass-card flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-line flex items-center justify-center text-accent flex-shrink-0">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-muted uppercase">Empresa</div>
                  <div className="text-sm font-medium text-white mt-0.5">
                    Ultimate Soluções e Tecnologia Ltda.
                  </div>
                  <div className="text-xs text-muted mt-0.5">
                    Sistemas Governamentais & Corporativos
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl glass-card flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-white/[0.06] border border-line flex items-center justify-center text-accent flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-mono text-muted uppercase">Canal Direto</div>
                  <a href="mailto:contato@ultimatetecnologia.com.br" className="block wrap-anywhere text-sm font-medium text-white mt-0.5 hover:underline">
                    contato@ultimatetecnologia.com.br
                  </a>
                  <div className="text-xs text-muted mt-0.5">
                    Converse sobre os sistemas e a implantação
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Formulário Comercial (7 Colunas) */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8 relative">
              {enviado ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-white/[0.06] border border-line flex items-center justify-center text-[#7fc29b] mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-medium text-white">Conclua o envio no seu e-mail</h3>
                  <p className="text-sm text-ink max-w-md mx-auto leading-relaxed">
                    Abrimos seu aplicativo de e-mail com a solicitação preenchida. Confira a mensagem e envie por lá. Se ele não abriu, escreva para contato@ultimatetecnologia.com.br.
                  </p>
                  <button
                    type="button"
                    onClick={() => setEnviado(false)}
                    className="btn-secondary text-xs !py-2 !px-4 mt-4"
                  >
                    Voltar aos dados
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="mb-6 text-sm leading-relaxed text-muted">Preencha os dados para preparar sua mensagem. O envio será feito pelo seu aplicativo de e-mail.</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contato-nome" className="block text-xs font-medium text-ink mb-1.5">
                        Nome do Solicitante *
                      </label>
                      <input
                        id="contato-nome"
                        type="text"
                        required
                        placeholder="Ex: João da Silva"
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        className="w-full bg-white/[0.03] border border-line rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#4a4a4e]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contato-organizacao" className="block text-xs font-medium text-ink mb-1.5">
                        Prefeitura / Órgão / Empresa *
                      </label>
                      <input
                        id="contato-organizacao"
                        type="text"
                        required
                        placeholder="Ex: Prefeitura Municipal"
                        value={formData.organizacao}
                        onChange={(e) => setFormData({ ...formData, organizacao: e.target.value })}
                        className="w-full bg-white/[0.03] border border-line rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#4a4a4e]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="contato-email" className="block text-xs font-medium text-ink mb-1.5">
                        E-mail Institucional *
                      </label>
                      <input
                        id="contato-email"
                        type="email"
                        required
                        placeholder="nome@prefeitura.gov.br"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white/[0.03] border border-line rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#4a4a4e]"
                      />
                    </div>

                    <div>
                      <label htmlFor="contato-telefone" className="block text-xs font-medium text-ink mb-1.5">
                        Telefone / WhatsApp *
                      </label>
                      <input
                        id="contato-telefone"
                        type="tel"
                        required
                        placeholder="(00) 00000-0000"
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        className="w-full bg-white/[0.03] border border-line rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#4a4a4e]"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contato-solucaoInteresse" className="block text-xs font-medium text-ink mb-1.5">
                      Solução de Principal Interesse
                    </label>
                    <select
                        id="contato-solucaoInteresse"
                      value={formData.solucaoInteresse}
                      onChange={(e) => setFormData({ ...formData, solucaoInteresse: e.target.value })}
                      className="w-full bg-bg border border-line rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#4a4a4e]"
                    >
                      <option value="todos">Todas as Soluções / Apresentação Geral</option>
                      {SOLUCOES.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.nome} — {s.categoriaLabel}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contato-mensagem" className="block text-xs font-medium text-ink mb-1.5">
                      Como podemos ajudar sua instituição?
                    </label>
                    <textarea
                        id="contato-mensagem"
                      rows={3}
                      placeholder="Descreva brevemente as demandas atuais ou o objetivo da implantação..."
                      value={formData.mensagem}
                      onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                      className="w-full bg-white/[0.03] border border-line rounded-xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-[#4a4a4e]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full text-sm !py-3.5 justify-center"
                  >
                    <span>Preparar e-mail de demonstração</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
