export interface ProductScreen {
  label: string;
  caption: string;
  src: string;
  width: number;
  height: number;
  source: string;
  kind: 'application' | 'prototype';
}

/** Capturas das aplicações em cenários demonstrativos personalizados. */
export const PRODUCT_SCREENS: Record<string, ProductScreen[]> = {
  "gerenciamento-turmas": [
    {
      "label": "Turmas e vagas",
      "caption": "A coordenação acompanha seis turmas e 144 matrículas em 180 vagas. Modalidade, inscrições e ocupação ficam reunidas no painel integrado ao portal.",
      "src": "/screenshots/municipal/escolinhas-gestao-f66066b345.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Módulo integrado ao portal municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Escolinhas no portal",
      "caption": "As famílias encontram as modalidades no próprio site municipal. A oferta pública apresenta as turmas e leva aos detalhes para escolher uma atividade.",
      "src": "/screenshots/municipal/escolinhas-portal-4bb0820524.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Módulo integrado ao portal municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Da oferta à inscrição",
      "caption": "A família consulta idade, local e horários antes de inscrever o participante. A gestão recebe a demanda vinculada à turma escolhida.",
      "src": "/screenshots/municipal/escolinhas-inscricao-publica-faf7e67002.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Módulo integrado ao portal municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Participantes e responsáveis",
      "caption": "Na turma de futsal, a secretaria confere os 24 participantes e seus responsáveis. A ocupação das vagas acompanha as matrículas registradas.",
      "src": "/screenshots/municipal/escolinhas-matriculas-ecfce12cc2.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Módulo integrado ao portal municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Agenda de aulas",
      "caption": "Professor, dias de aula e pausas pertencem à mesma turma. A coordenação consulta o calendário para organizar o atendimento durante o período.",
      "src": "/screenshots/municipal/escolinhas-agenda-7c64af018b.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Módulo integrado ao portal municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Aulas e chamadas",
      "caption": "A coordenação confere as aulas previstas e as chamadas realizadas. O histórico permite localizar a aula e acompanhar o registro do professor.",
      "src": "/screenshots/municipal/escolinhas-chamadas-f7dfdd691b.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Módulo integrado ao portal municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Frequência por participante",
      "caption": "Presenças e faltas alimentam o percentual individual. Duas ausências consecutivas ficam visíveis para a equipe acompanhar o participante.",
      "src": "/screenshots/municipal/escolinhas-frequencia-0495533707.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Módulo integrado ao portal municipal · Dados fictícios.",
      "kind": "application"
    }
  ],
  "tramita": [
    {
      "label": "Trabalho por setor",
      "caption": "A Administração organiza os documentos por situação. Na base demonstrativa, 16 aguardam recebimento e 64 estão em análise, com responsável e última movimentação.",
      "src": "/screenshots/municipal/tramita-fila-de36197b89.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Alvará de construção",
      "caption": "Um serviço com orientação própria, setor responsável e formulário específico. O solicitante entende o que precisa reunir para iniciar o pedido.",
      "src": "/screenshots/municipal/tramita-alvara-0a39539deb.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Dados do requerimento",
      "caption": "O formulário de alvará reúne os dados necessários ao atendimento. A estrutura do serviço orienta o preenchimento e a documentação antes do protocolo.",
      "src": "/screenshots/municipal/tramita-alvara-dados-4bdf15c4cd.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Solicitação de manutenção",
      "caption": "Um pedido de poda informa endereço, ponto de referência e a situação encontrada. A demanda chega ao órgão responsável com contexto para a vistoria.",
      "src": "/screenshots/municipal/tramita-manutencao-4bbd190ab5.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Documento e encaminhamento",
      "caption": "A equipe consulta o assunto, o interessado e o histórico do pedido de iluminação pública. As mensagens de encaminhamento permanecem junto ao documento.",
      "src": "/screenshots/municipal/tramita-documento-be5f4b35a6.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Conversa e despacho",
      "caption": "A abertura e a análise ficam na conversa do protocolo. A equipe consulta as mensagens anteriores antes de responder ou encaminhar a próxima providência.",
      "src": "/screenshots/municipal/tramita-historico-99794dff7f.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    }
  ],
  "progressao": [
    {
      "label": "Visão do RH",
      "caption": "O RH acompanha 96 servidores, 24 processos em andamento e 60 concessões no ano. Os indicadores ajudam a localizar o trabalho que precisa avançar.",
      "src": "/screenshots/municipal/progressao-painel-78d901758f.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Etapas do processo",
      "caption": "A primeira etapa está aprovada e a próxima ação orienta o encaminhamento à comissão. Documentos e análise acompanham a evolução do pedido.",
      "src": "/screenshots/municipal/progressao-processo-6c3e2e1ce4.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Ficha funcional",
      "caption": "O vínculo do servidor, os registros da carreira e os documentos ficam associados à ficha. A análise começa com o histórico disponível à equipe.",
      "src": "/screenshots/municipal/progressao-ficha-19dcceb5ea.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Consulta e relatórios",
      "caption": "Filtros de período e situação ajudam o RH a consultar os processos. A equipe prepara o acompanhamento da carreira a partir dos registros do sistema.",
      "src": "/screenshots/municipal/progressao-relatorios-ff62fd01ef.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    }
  ],
  "diario-oficial": [
    {
      "label": "Edições publicadas",
      "caption": "A edição mais recente, o calendário e o acervo ficam na mesma página. O cidadão encontra o caderno oficial por data e pode abrir ou baixar o PDF.",
      "src": "/screenshots/municipal/doe-edicoes-a85523dbd3.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Leitura da edição",
      "caption": "O leitor reúne os atos publicados, seus órgãos e o arquivo da edição. A demonstração utiliza PDFs locais e informa a ausência de assinatura digital.",
      "src": "/screenshots/municipal/doe-leitura-ee7f39ee5b.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Busca por atos",
      "caption": "Quem procura uma portaria ou um aviso pode consultar as matérias individualmente, sem precisar percorrer todas as páginas de cada edição.",
      "src": "/screenshots/municipal/doe-consulta-8969a2c048.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Texto completo do ato",
      "caption": "O cidadão abre a matéria para ler seu conteúdo e identificar a publicação de origem. O acervo permanece acessível para consultas posteriores.",
      "src": "/screenshots/municipal/doe-ato-eecce16d82.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    }
  ],
  "fila-creche": [
    {
      "label": "Fila e classificação",
      "caption": "A Educação consulta inscrições, classificação e situação em uma lista organizada. A apresentação usa o visual atual da aplicação, com identidade municipal genérica.",
      "src": "/screenshots/municipal/creche-fila-d06a341eb6.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Prioridades e filtros",
      "caption": "A equipe filtra os pedidos para acompanhar prioridades e localizar famílias. A classificação auxilia a análise conforme os critérios configurados.",
      "src": "/screenshots/municipal/creche-prioridades-fb5bb637b7.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Inscrição em detalhe",
      "caption": "Dados do pedido, composição familiar e critérios ficam reunidos na inscrição. A equipe confere as informações antes de prosseguir com o atendimento.",
      "src": "/screenshots/municipal/creche-inscricao-c3d417b94d.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Consulta para as famílias",
      "caption": "A consulta pública permite acompanhar a lista com identificação protegida. A família acompanha o pedido sem expor os dados completos das crianças.",
      "src": "/screenshots/municipal/creche-consulta-publica-bbac95a0d8.webp",
      "width": 670,
      "height": 654,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Visão da Educação",
      "caption": "O painel reúne inscrições, convocados e matriculados para o acompanhamento da rede. A gestão identifica a situação geral antes de consultar cada pedido.",
      "src": "/screenshots/municipal/creche-painel-9082e501f7.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    }
  ],
  "agendamento-cin": [
    {
      "label": "Serviços municipais",
      "caption": "Um portal de agendamento com atendimento ao cidadão, tributos e assistência social. Esta edição personalizada apresenta serviços municipais de forma genérica.",
      "src": "/screenshots/municipal/agenda-servicos-c46d965633.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Identificação do cidadão",
      "caption": "Nome, contato e identificação preparam o agendamento. Os dados mostrados são fictícios e servem para demonstrar o preenchimento das etapas.",
      "src": "/screenshots/municipal/agenda-identificacao-0af4ca043d.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Data e horário",
      "caption": "O cidadão consulta dias e horários disponíveis antes de escolher o atendimento. A agenda apresenta a disponibilidade para organizar a chegada à unidade.",
      "src": "/screenshots/municipal/agenda-calendario-cd17476adf.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Conferência do pedido",
      "caption": "Antes da confirmação, o cidadão revisa os dados e o horário escolhido. O cenário demonstra o fluxo sem registrar um atendimento em uma base real.",
      "src": "/screenshots/municipal/agenda-conferencia-6aa89569ba.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Agenda da equipe",
      "caption": "A unidade consulta os atendimentos previstos e seus protocolos. A rotina deixa de depender de uma lista separada da marcação feita pelo cidadão.",
      "src": "/screenshots/municipal/agenda-operacao-60f9f414b8.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    }
  ],
  "memorias-chapadao": [
    {
      "label": "Histórias da localidade",
      "caption": "Fotografias, capítulos e temas convidam o visitante a conhecer a trajetória da comunidade. O site valoriza o acervo como uma experiência de descoberta.",
      "src": "/screenshots/municipal/memorias-acervo-d161b47587.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios. Fotografias ilustrativas de acervo público.",
      "kind": "application"
    },
    {
      "label": "Linha do tempo",
      "caption": "Os capítulos aparecem por período, aproximando a história dos lugares e das pessoas. O visitante percorre a formação da localidade em ordem cronológica.",
      "src": "/screenshots/municipal/memorias-cronologia-e37ea73943.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios. Fotografias ilustrativas de acervo público.",
      "kind": "application"
    },
    {
      "label": "Pesquisa por temas",
      "caption": "Fundação, famílias, escolas e urbanização ajudam estudantes e moradores a encontrar os assuntos que procuram. O acervo pode ser explorado por interesse.",
      "src": "/screenshots/municipal/memorias-temas-e46d7d3327.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios. Fotografias ilustrativas de acervo público.",
      "kind": "application"
    },
    {
      "label": "Leitura das histórias",
      "caption": "Um capítulo reúne narrativa, fotografia e referências em uma página de leitura. Recursos de tamanho de texto e áudio apoiam a exploração do conteúdo.",
      "src": "/screenshots/municipal/memorias-leitura-053f02472b.webp",
      "width": 1440,
      "height": 960,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios. Fotografias ilustrativas de acervo público.",
      "kind": "application"
    },
    {
      "label": "Fotografias em destaque",
      "caption": "A ampliação permite observar os detalhes de cada registro. Nesta edição, os textos são fictícios e as fotografias de acervo público são ilustrativas.",
      "src": "/screenshots/municipal/memorias-fotografia-21b870b546.webp",
      "width": 1440,
      "height": 960,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios. Fotografias ilustrativas de acervo público.",
      "kind": "application"
    }
  ],
  "ranking-xadrez": [
    {
      "label": "Ranking do circuito",
      "caption": "Atletas fictícios aparecem com classificação e rating atualizado. A comunidade acompanha a competição em um site demonstrativo com identidade própria.",
      "src": "/screenshots/municipal/xadrez-ranking-fea00de9d6.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Categorias de atletas",
      "caption": "O filtro Sub-17 mostra os participantes da categoria. A organização consulta cada grupo sem manter classificações em planilhas separadas.",
      "src": "/screenshots/municipal/xadrez-categorias-9aa7803682.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Perfil e evolução",
      "caption": "O perfil reúne a evolução do rating e os indicadores do atleta. Nomes, partidas e resultados pertencem exclusivamente ao cenário fictício.",
      "src": "/screenshots/municipal/xadrez-perfil-3c8a78d71d.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Histórico de partidas",
      "caption": "Adversários, resultados e variações de rating registram a trajetória do participante. O visitante consegue acompanhar como a classificação foi construída.",
      "src": "/screenshots/municipal/xadrez-historico-f4da2c7f15.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Confrontos da rodada",
      "caption": "As partidas previstas apresentam os adversários para a próxima rodada. Organização e participantes consultam o mesmo quadro público de confrontos.",
      "src": "/screenshots/municipal/xadrez-confrontos-f94ef39179.webp",
      "width": 1425,
      "height": 950,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    }
  ],
  "painel-obras": [
    {
      "label": "Carteira de obras",
      "caption": "A gestão acompanha 12 obras por situação e avanço físico. A visão da carteira ajuda a escolher o que precisa de acompanhamento mais próximo.",
      "src": "/screenshots/municipal/obras-carteira-ff9f299afa.webp",
      "width": 1275,
      "height": 717,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Etapas da execução",
      "caption": "A abertura de uma obra apresenta suas etapas e o andamento registrado. A equipe relaciona a visão geral com os serviços que compõem a execução.",
      "src": "/screenshots/municipal/obras-etapas-cb04d1a2e6.webp",
      "width": 1280,
      "height": 720,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Atenção aos atrasos",
      "caption": "O filtro destaca obras atrasadas e permite consultar o ponto de atenção. A gestão consegue orientar a reunião de acompanhamento com o histórico disponível.",
      "src": "/screenshots/municipal/obras-atrasos-5755abba57.webp",
      "width": 1280,
      "height": 720,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Obras concluídas",
      "caption": "As entregas permanecem consultáveis na carteira. A equipe acompanha o que foi concluído e mantém o registro das etapas da execução.",
      "src": "/screenshots/municipal/obras-entregas-b851ba8ef6.webp",
      "width": 1280,
      "height": 720,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    }
  ],
  "procuradoria-digital": [
    {
      "label": "Rotina da Procuradoria",
      "caption": "Processos, atividades e prazos aparecem no acompanhamento da equipe. A base fictícia permite observar a distribuição do trabalho jurídico.",
      "src": "/screenshots/municipal/procuradoria-painel-8a20cfcfa6.webp",
      "width": 1280,
      "height": 720,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Prazo em detalhe",
      "caption": "A atividade selecionada apresenta contexto e responsável para a análise da equipe. O acompanhamento depende dos registros e da conferência dos profissionais.",
      "src": "/screenshots/municipal/procuradoria-prazo-295d1c1b5d.webp",
      "width": 1280,
      "height": 720,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Quadro de atividades",
      "caption": "O quadro organiza as atividades por etapa. Procuradores e assessores acompanham a distribuição do trabalho e o que precisa avançar.",
      "src": "/screenshots/municipal/procuradoria-equipe-8addf81c81.webp",
      "width": 1280,
      "height": 720,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Processo e histórico",
      "caption": "As informações do processo ficam reunidas para consulta da Procuradoria. O cenário mostra demandas fictícias, sem dados de partes ou casos reais.",
      "src": "/screenshots/municipal/procuradoria-processos-afd8afbbb6.webp",
      "width": 1280,
      "height": 720,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    }
  ],
  "site-institucional": [
    {
      "label": "Guia de serviços",
      "caption": "O cidadão encontra os serviços no portal municipal, consulta as orientações e localiza o caminho para o atendimento. A comunicação começa pela necessidade de quem acessa.",
      "src": "/screenshots/municipal/site-servicos-afb6d69290.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Acesso à transparência",
      "caption": "A navegação reúne os assuntos de transparência pública para facilitar a consulta. A identidade demonstrativa apresenta o portal como Prefeitura Municipal.",
      "src": "/screenshots/municipal/site-transparencia-a9bdc7b0b8.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Canais de atendimento",
      "caption": "Ouvidoria, pedidos de informação e orientação aparecem em uma área própria. O visitante encontra o canal adequado para a demanda que precisa registrar.",
      "src": "/screenshots/municipal/site-atendimento-dd8cdd37b4.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Orientações ao cidadão",
      "caption": "Perguntas e instruções ajudam a preparar o atendimento. O portal municipal serve como referência para informações que costumam chegar ao balcão.",
      "src": "/screenshots/municipal/site-orientacoes-14be2c10de.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    }
  ],
  "apuracao-eleicoes": [
    {
      "label": "Cobertura das seções",
      "caption": "O mapa acompanha 24 de 30 seções em um cenário simulado. O painel de apuração paralela informa expressamente que o resultado oficial é divulgado pelo TSE.",
      "src": "/screenshots/municipal/apuracao-cobertura-9bb2b2682a.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Resultado por seção",
      "caption": "A seleção de uma seção aproxima os totais do boletim que os originou. Os números apresentados foram criados para demonstrar a interface.",
      "src": "/screenshots/municipal/apuracao-secao-821ba29b3a.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Conferência do boletim",
      "caption": "O detalhamento reúne os totais e o texto de origem do boletim demonstrativo. A equipe consegue consultar o registro utilizado na consolidação paralela.",
      "src": "/screenshots/municipal/apuracao-conferencia-1aacd3a2a8.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    },
    {
      "label": "Histórico de registros",
      "caption": "A lista apresenta os boletins registrados, suas seções e o momento do lançamento. O histórico ajuda a acompanhar a cobertura do trabalho da equipe.",
      "src": "/screenshots/municipal/apuracao-historico-a63bf3b869.webp",
      "width": 1265,
      "height": 712,
      "source": "Versão demonstrativa personalizada · Prefeitura Municipal · Dados fictícios.",
      "kind": "application"
    }
  ],
  "crm-publico": [
    {
      "label": "Atendimento por assunto",
      "caption": "O visitante escolhe o assunto para iniciar uma conversa de orientação municipal. Esta tela pertence a um protótipo navegável com respostas simuladas.",
      "src": "/screenshots/municipal/crm-servicos-15cbe1b321.webp",
      "width": 1265,
      "height": 712,
      "source": "Protótipo navegável · Respostas simuladas · Prefeitura Municipal.",
      "kind": "prototype"
    },
    {
      "label": "Orientação sobre serviços",
      "caption": "Uma conversa demonstra como reunir contexto sobre iluminação pública e orientar o cidadão. As respostas são locais e não acionam sistemas externos.",
      "src": "/screenshots/municipal/crm-orientacao-52091faac9.webp",
      "width": 1265,
      "height": 712,
      "source": "Protótipo navegável · Respostas simuladas · Prefeitura Municipal.",
      "kind": "prototype"
    },
    {
      "label": "Pedido de atendimento humano",
      "caption": "O protótipo mostra a intenção de encaminhar a conversa a um atendente. Esta demonstração ocorre sem transferência real para uma central de atendimento.",
      "src": "/screenshots/municipal/crm-atendente-d1b4b2d2a4.webp",
      "width": 1265,
      "height": 712,
      "source": "Protótipo navegável · Respostas simuladas · Prefeitura Municipal.",
      "kind": "prototype"
    }
  ]
};
