'use client';

import React, { useState } from 'react';
import { Mail, Phone, Building, Send, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';
import { SOLUCOES } from '@/data/solucoes';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    nome: '',
    organizacao: '',
    cargo: '',
    email: '',
    telefone: '',
    solucaoInteresse: 'todos',
    mensagem: ''
  });

  const [enviado, setEnviado] = useState(false);
  const [carregando, setCarregando] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCarregando(true);
    // Simulação de envio com validação
    setTimeout(() => {
      setCarregando(false);
      setEnviado(true);
    }, 700);
  };

  return (
    <section id="contato" className="relative py-24 border-t border-white/[0.08] bg-[#07090c]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Informações de Contato / Apresentação (5 Colunas) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold uppercase tracking-wider bg-white/[0.04] border border-white/[0.08] text-blue-400">
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Atendimento Comercial</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Vamos modernizar a gestão da sua instituição?
            </h2>

            <p className="text-base text-slate-300 leading-relaxed">
              Agende uma demonstração ao vivo dos sistemas com nossos especialistas técnicos. Analisamos as necessidades da sua prefeitura ou órgão público e apresentamos o plano ideal de implantação.
            </p>

            <div className="pt-4 space-y-4">
              <div className="p-4 rounded-xl glass-card flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase">Empresa</div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    Ultimate Soluções e Tecnologia Ltda.
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Sistemas Governamentais & Corporativos
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl glass-card flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase">Canal Direto</div>
                  <div className="text-sm font-semibold text-white mt-0.5">
                    contato@ultimatetecnologia.com.br
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    Retorno técnico em até 24 horas úteis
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
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">Solicitação Recebida com Sucesso!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Agradecemos o contato. Nossa equipe técnica entrará em contato através do e-mail ou telefone informado para agendar a apresentação das soluções.
                  </p>
                  <button
                    type="button"
                    onClick={() => setEnviado(false)}
                    className="btn-secondary text-xs !py-2 !px-4 mt-4"
                  >
                    Enviar nova mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Nome do Solicitante *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: João da Silva"
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Prefeitura / Órgão / Empresa *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Ex: Prefeitura Municipal"
                        value={formData.organizacao}
                        onChange={(e) => setFormData({ ...formData, organizacao: e.target.value })}
                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        E-mail Institucional *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="nome@prefeitura.gov.br"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-300 mb-1.5">
                        Telefone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="(00) 00000-0000"
                        value={formData.telefone}
                        onChange={(e) => setFormData({ ...formData, telefone: e.target.value })}
                        className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Solução de Principal Interesse
                    </label>
                    <select
                      value={formData.solucaoInteresse}
                      onChange={(e) => setFormData({ ...formData, solucaoInteresse: e.target.value })}
                      className="w-full bg-[#0d1015] border border-white/[0.08] rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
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
                    <label className="block text-xs font-medium text-slate-300 mb-1.5">
                      Como podemos ajudar sua instituição?
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Descreva brevemente as demandas atuais ou o objetivo da implantação..."
                      value={formData.mensagem}
                      onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                      className="w-full bg-white/[0.03] border border-white/[0.08] rounded-xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={carregando}
                    className="btn-primary w-full text-sm !py-3.5 justify-center"
                  >
                    {carregando ? (
                      <span>Enviando solicitação...</span>
                    ) : (
                      <>
                        <span>Solicitar Apresentação Técnica</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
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
