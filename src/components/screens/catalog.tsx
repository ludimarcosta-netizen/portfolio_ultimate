import React from 'react';
import type { ScreenSlide } from './ScreenCarousel';
import { TramitaAssinatura, TramitaDashboard, TramitaProcesso } from './tramita';
import { DoeBusca, DoeEditorial, DoeLeitor } from './doe';
import { ProgressaoFicha, ProgressaoLrf, ProgressaoPrazos } from './progressao';

/** Telas ilustrativas por sistema (dados fictícios). */
export const PRODUCT_SCREENS: Record<string, ScreenSlide[]> = {
  tramita: [
    {
      label: 'Central de ações',
      caption: 'O gestor vê a fila inteira priorizada por prazo, com o que vence nas próximas 48 horas em destaque.',
      node: <TramitaDashboard />,
    },
    {
      label: 'Processo',
      caption: 'Cada movimentação fica registrada com autor, data e anexos. A etapa atual é sempre clara para todos.',
      node: <TramitaProcesso />,
    },
    {
      label: 'Assinatura em lote',
      caption: 'Oito documentos assinados de uma vez, cada um com hash SHA-256 e folha de validação com QR Code.',
      node: <TramitaAssinatura />,
    },
  ],
  'diario-oficial': [
    {
      label: 'Fluxo editorial',
      caption: 'Do rascunho do setor à revisão jurídica e à edição do dia, sem e-mail nem planilha.',
      node: <DoeEditorial />,
    },
    {
      label: 'Edição publicada',
      caption: 'Caderno diagramado automaticamente, com sumário por secretaria e assinatura ICP-Brasil.',
      node: <DoeLeitor />,
    },
    {
      label: 'Consulta pública',
      caption: 'Qualquer cidadão encontra um ato em todas as edições, com o termo destacado no texto.',
      node: <DoeBusca />,
    },
  ],
  progressao: [
    {
      label: 'Painel de prazos',
      caption: 'Semáforo dos 120 dias legais: o RH age antes do prazo vencer e evita passivo trabalhista.',
      node: <ProgressaoPrazos />,
    },
    {
      label: 'Ficha do servidor',
      caption: 'Carreira, títulos e elegibilidade calculados direto do Plano de Cargos e Salários.',
      node: <ProgressaoFicha />,
    },
    {
      label: 'Impacto na LRF',
      caption: 'Antes de conceder, o prefeito vê quanto cada progressão pesa na folha e no limite da LRF.',
      node: <ProgressaoLrf />,
    },
  ],
};
