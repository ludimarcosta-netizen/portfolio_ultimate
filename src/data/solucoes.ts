export interface Funcionalidade {
  titulo: string;
  descricao: string;
}

export interface Solucao {
  id: string;
  slug: string;
  nome: string;
  tagline: string;
  categoria: 'gestao-publica' | 'transparencia' | 'educacao' | 'esporte-cultura' | 'cidadao' | 'processos-eleitorais' | 'juridico';
  categoriaLabel: string;
  badgeStatus: string;
  descricaoCurta: string;
  descricaoCompleta: string;
  problema: string;
  beneficios: string[];
  publicoAlvo: string[];
  funcionalidades: Funcionalidade[];
  stack: {
    frontend: string;
    backend: string;
    database: string;
    infra: string;
    destaques: string[];
  };
  destaqueHome: boolean;
  destaqueOrdem?: number;
  logoUrl?: string;
  urlExemplo?: string;
}

export const CATEGORIAS = [
  { id: 'todas', label: 'Todas as Soluções' },
  { id: 'gestao-publica', label: 'Gestão Pública' },
  { id: 'transparencia', label: 'Transparência & Atos' },
  { id: 'educacao', label: 'Educação Infantil' },
  { id: 'cidadao', label: 'Serviços ao Cidadão' },
  { id: 'esporte-cultura', label: 'Esporte, Cultura & Memória' },
  { id: 'processos-eleitorais', label: 'Processos Eleitorais' },
  { id: 'juridico', label: 'Procuradoria & Jurídico' },
] as const;

export const SOLUCOES: Solucao[] = [
  {
    "id": "tramita",
    "slug": "tramita",
    "nome": "Tramita",
    "tagline": "Do pedido do cidadão à providência do setor.",
    "categoria": "gestao-publica",
    "categoriaLabel": "Gestão Pública",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Receba requerimentos, organize o trabalho por secretaria e mantenha os despachos junto ao protocolo. Alvarás e demandas de manutenção seguem uma rotina que a equipe consegue acompanhar.",
    "descricaoCompleta": "Receba requerimentos, organize o trabalho por secretaria e mantenha os despachos junto ao protocolo. Alvarás e demandas de manutenção seguem uma rotina que a equipe consegue acompanhar.",
    "problema": "Pedidos chegam por canais diferentes, os documentos se espalham e ninguém sabe com segurança qual setor deve dar o próximo passo.",
    "beneficios": [
      "Pedidos organizados por serviço e órgão responsável",
      "Histórico do documento disponível para a equipe",
      "Fila de trabalho por situação e responsável"
    ],
    "publicoAlvo": [
      "Prefeitos e Secretários Municipais",
      "Setores de Protocolo Geral e Atendimento",
      "Departamentos Jurídicos e de Compras",
      "Servidores de todas as secretarias municipais",
      "Munícipes e empresas fornecedoras"
    ],
    "funcionalidades": [
      {
        "titulo": "Trabalho por setor",
        "descricao": "A Administração organiza os documentos por situação. Na base demonstrativa, 16 aguardam recebimento e 64 estão em análise, com responsável e última movimentação."
      },
      {
        "titulo": "Alvará de construção",
        "descricao": "Um serviço com orientação própria, setor responsável e formulário específico. O solicitante entende o que precisa reunir para iniciar o pedido."
      },
      {
        "titulo": "Dados do requerimento",
        "descricao": "O formulário de alvará reúne os dados necessários ao atendimento. A estrutura do serviço orienta o preenchimento e a documentação antes do protocolo."
      },
      {
        "titulo": "Solicitação de manutenção",
        "descricao": "Um pedido de poda informa endereço, ponto de referência e a situação encontrada. A demanda chega ao órgão responsável com contexto para a vistoria."
      }
    ],
    "stack": {
      "frontend": "Next.js 16, React 19, Tailwind CSS 4, shadcn/ui",
      "backend": "Fastify 5, TypeScript, Zod 4, Prisma 7",
      "database": "PostgreSQL 16 com particionamento e índices textuais",
      "infra": "Docker Multi-stage, Dokploy, Redis para filas",
      "destaques": [
        "Monorepo pnpm estruturado",
        "Validador público por QR Code",
        "Sessões HTTP-only com tokens rotativos"
      ]
    },
    "destaqueHome": true,
    "destaqueOrdem": 1,
    "logoUrl": "/brand/tramita-logo.png"
  },
  {
    "id": "site-institucional",
    "slug": "site-institucional",
    "nome": "Portal Municipal",
    "tagline": "O serviço que o cidadão procura começa no seu site.",
    "categoria": "transparencia",
    "categoriaLabel": "Transparência & Atos",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Reúna serviços, transparência e canais de atendimento em um portal com a identidade da sua instituição. Ajude o cidadão a encontrar informações e chegar ao atendimento adequado.",
    "descricaoCompleta": "Reúna serviços, transparência e canais de atendimento em um portal com a identidade da sua instituição. Ajude o cidadão a encontrar informações e chegar ao atendimento adequado.",
    "problema": "Informações dispersas e serviços difíceis de encontrar fazem o cidadão depender do telefone ou do balcão para resolver dúvidas simples.",
    "beneficios": [
      "Guia de serviços acessível pelo portal",
      "Transparência e atendimento com navegação organizada",
      "Conteúdo institucional com a identidade do município"
    ],
    "publicoAlvo": [
      "Prefeituras Municipais e Câmaras de Vereadores",
      "Controladorias Internas e Ouvidorias",
      "Assessorias de Comunicação e Imprensa",
      "Cidadãos, jornalistas e órgãos de controle externo"
    ],
    "funcionalidades": [
      {
        "titulo": "Guia de serviços",
        "descricao": "O cidadão encontra os serviços no portal municipal, consulta as orientações e localiza o caminho para o atendimento. A comunicação começa pela necessidade de quem acessa."
      },
      {
        "titulo": "Acesso à transparência",
        "descricao": "A navegação reúne os assuntos de transparência pública para facilitar a consulta. A identidade demonstrativa apresenta o portal como Prefeitura Municipal."
      },
      {
        "titulo": "Canais de atendimento",
        "descricao": "Ouvidoria, pedidos de informação e orientação aparecem em uma área própria. O visitante encontra o canal adequado para a demanda que precisa registrar."
      },
      {
        "titulo": "Orientações ao cidadão",
        "descricao": "Perguntas e instruções ajudam a preparar o atendimento. O portal municipal serve como referência para informações que costumam chegar ao balcão."
      }
    ],
    "stack": {
      "frontend": "Next.js 16.4, React 19.3, TypeScript, Tailwind CSS",
      "backend": "Node.js, PostgreSQL 18, Dokploy Runner",
      "database": "PostgreSQL 18 com auditoria relacional",
      "infra": "Docker Multi-stage, Dokploy PaaS, Traefik, Cloudflare Tunnel",
      "destaques": [
        "Worker com Chromium para testes de integridade",
        "IA de conformidade com modelo local",
        "Autodeploy via Gitea"
      ]
    },
    "destaqueHome": false,
    "logoUrl": "/brand/ultimate.png"
  },
  {
    "id": "progressao",
    "slug": "progressao",
    "nome": "Progressão Funcional",
    "tagline": "Cada pedido de carreira com histórico e próximo passo.",
    "categoria": "gestao-publica",
    "categoriaLabel": "Gestão Pública",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Reúna ficha funcional, documentos e análises na rotina do RH. Acompanhe o processo por etapas e identifique o que falta para o pedido seguir.",
    "descricaoCompleta": "Reúna ficha funcional, documentos e análises na rotina do RH. Acompanhe o processo por etapas e identifique o que falta para o pedido seguir.",
    "problema": "O RH precisa cruzar fichas, documentos e planilhas para descobrir a situação de cada solicitação de progressão.",
    "beneficios": [
      "Ficha e documentos vinculados ao servidor",
      "Processos organizados por etapa e situação",
      "Consultas para acompanhar o trabalho do RH"
    ],
    "publicoAlvo": [
      "Secretarias de Administração e Gestão de Pessoas (RH)",
      "Comissões Permanentes de Avaliação de Carreira",
      "Procuradoria Jurídica Municipal",
      "Prefeitos e Ordenadores de Despesa",
      "Servidores públicos efetivos"
    ],
    "funcionalidades": [
      {
        "titulo": "Visão do RH",
        "descricao": "O RH acompanha 96 servidores, 24 processos em andamento e 60 concessões no ano. Os indicadores ajudam a localizar o trabalho que precisa avançar."
      },
      {
        "titulo": "Etapas do processo",
        "descricao": "A primeira etapa está aprovada e a próxima ação orienta o encaminhamento à comissão. Documentos e análise acompanham a evolução do pedido."
      },
      {
        "titulo": "Ficha funcional",
        "descricao": "O vínculo do servidor, os registros da carreira e os documentos ficam associados à ficha. A análise começa com o histórico disponível à equipe."
      },
      {
        "titulo": "Consulta e relatórios",
        "descricao": "Filtros de período e situação ajudam o RH a consultar os processos. A equipe prepara o acompanhamento da carreira a partir dos registros do sistema."
      }
    ],
    "stack": {
      "frontend": "Django Templates modernos, Tailwind CSS, Componentes responsivos",
      "backend": "Python 3.12, Django 5 com arquitetura modular",
      "database": "PostgreSQL 16 com auditoria de registros e exclusão lógica",
      "infra": "Docker Compose com proxy Caddy (HTTPS automático)",
      "destaques": [
        "Cobertura de testes com pytest e ruff",
        "Histórico completo de alterações com IP e autor",
        "Semáforo de prazos de 120 dias"
      ]
    },
    "destaqueHome": true,
    "destaqueOrdem": 2,
    "logoUrl": "/brand/logo-progressao.webp"
  },
  {
    "id": "diario-oficial",
    "slug": "diario-oficial",
    "nome": "Diário Oficial Eletrônico",
    "tagline": "Publique os atos. Facilite a consulta.",
    "categoria": "transparencia",
    "categoriaLabel": "Transparência & Atos",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Organize as edições do Diário Oficial e ofereça ao cidadão um acervo por data e assunto. O texto da matéria e o caderno em PDF ficam disponíveis para consulta.",
    "descricaoCompleta": "Organize as edições do Diário Oficial e ofereça ao cidadão um acervo por data e assunto. O texto da matéria e o caderno em PDF ficam disponíveis para consulta.",
    "problema": "Quando os atos ficam apenas em arquivos dispersos, encontrar uma publicação antiga toma tempo de servidores e cidadãos.",
    "beneficios": [
      "Edições organizadas por data e calendário",
      "Consulta individual ao texto das matérias",
      "Acesso ao PDF e ao acervo de publicações"
    ],
    "publicoAlvo": [
      "Gabinetes de Prefeitos e Secretarias de Governo",
      "Setores de Atos Oficiais e Redação Legislativa",
      "Servidores responsáveis pela publicação de editais e licitações",
      "Advogados, concurseiros e cidadãos"
    ],
    "funcionalidades": [
      {
        "titulo": "Edições publicadas",
        "descricao": "A edição mais recente, o calendário e o acervo ficam na mesma página. O cidadão encontra o caderno oficial por data e pode abrir ou baixar o PDF."
      },
      {
        "titulo": "Leitura da edição",
        "descricao": "O leitor reúne os atos publicados, seus órgãos e o arquivo da edição. A demonstração utiliza PDFs locais e informa a ausência de assinatura digital."
      },
      {
        "titulo": "Busca por atos",
        "descricao": "Quem procura uma portaria ou um aviso pode consultar as matérias individualmente, sem precisar percorrer todas as páginas de cada edição."
      },
      {
        "titulo": "Texto completo do ato",
        "descricao": "O cidadão abre a matéria para ler seu conteúdo e identificar a publicação de origem. O acervo permanece acessível para consultas posteriores."
      }
    ],
    "stack": {
      "frontend": "React, Next.js, Tailwind CSS, Leitor Web responsivo",
      "backend": "Node.js, Express, Prisma ORM",
      "database": "PostgreSQL 16 com índices de busca textual",
      "infra": "Docker Compose, geração de PDF headless",
      "destaques": [
        "Captura e leitura em 320/390/768/desktop",
        "Integração ICP-Brasil",
        "Diagramador automático de colunas"
      ]
    },
    "destaqueHome": true,
    "destaqueOrdem": 3,
    "logoUrl": "/brand/ultimate-logo-light.png"
  },
  {
    "id": "ranking-xadrez",
    "slug": "ranking-xadrez",
    "nome": "Ranking de Xadrez",
    "tagline": "Cada rodada conta uma nova história no ranking.",
    "categoria": "esporte-cultura",
    "categoriaLabel": "Esporte, Cultura & Memória",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Dê visibilidade ao circuito de xadrez com classificação pública, categorias e perfis dos atletas. Participantes acompanham a evolução do rating, o histórico de partidas e os próximos confrontos.",
    "descricaoCompleta": "Dê visibilidade ao circuito de xadrez com classificação pública, categorias e perfis dos atletas. Participantes acompanham a evolução do rating, o histórico de partidas e os próximos confrontos.",
    "problema": "Classificações e resultados em planilhas dificultam acompanhar a evolução dos atletas e divulgar as próximas partidas.",
    "beneficios": [
      "Ranking público por categoria",
      "Perfil do atleta com evolução e histórico",
      "Confrontos disponíveis para os participantes"
    ],
    "publicoAlvo": [
      "Secretarias Municipais de Esporte e Juventude",
      "Clubes, Associações de Xadrez e Escolas",
      "Organizadores e Árbitros de Torneios",
      "Atletas e comunidade enxadrística"
    ],
    "funcionalidades": [
      {
        "titulo": "Ranking do circuito",
        "descricao": "Atletas fictícios aparecem com classificação e rating atualizado. A comunidade acompanha a competição em um site demonstrativo com identidade própria."
      },
      {
        "titulo": "Categorias de atletas",
        "descricao": "O filtro Sub-17 mostra os participantes da categoria. A organização consulta cada grupo sem manter classificações em planilhas separadas."
      },
      {
        "titulo": "Perfil e evolução",
        "descricao": "O perfil reúne a evolução do rating e os indicadores do atleta. Nomes, partidas e resultados pertencem exclusivamente ao cenário fictício."
      },
      {
        "titulo": "Histórico de partidas",
        "descricao": "Adversários, resultados e variações de rating registram a trajetória do participante. O visitante consegue acompanhar como a classificação foi construída."
      }
    ],
    "stack": {
      "frontend": "Next.js 15+, React 19, TypeScript, Tailwind CSS",
      "backend": "Next.js App Router API, SQLite WAL de alta performance",
      "database": "SQLite persistente com rotinas transacionais",
      "infra": "Vercel / Dokploy Docker, WASM para inferência biométrica",
      "destaques": [
        "Algoritmo FIDE Swiss holandês",
        "Regulamento oficial em PDF",
        "Modelos ONNX embarcados"
      ]
    },
    "destaqueHome": false,
    "logoUrl": "/brand/ultimate-claro.png"
  },
  {
    "id": "memorias-chapadao",
    "slug": "memorias-chapadao",
    "nome": "Memórias da Localidade",
    "tagline": "A história da sua cidade merece ser descoberta.",
    "categoria": "esporte-cultura",
    "categoriaLabel": "Esporte, Cultura & Memória",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Transforme histórias, fotografias e documentos em um site que aproxima moradores, estudantes e visitantes da memória local. Organize o acervo por temas e períodos, com leitura dos capítulos e imagens em destaque.",
    "descricaoCompleta": "Transforme histórias, fotografias e documentos em um site que aproxima moradores, estudantes e visitantes da memória local. Organize o acervo por temas e períodos, com leitura dos capítulos e imagens em destaque.",
    "problema": "Fotografias e relatos guardados em arquivos pouco acessíveis acabam distantes das novas gerações e de quem deseja conhecer a história da comunidade.",
    "beneficios": [
      "Histórias da localidade reunidas em um acervo acessível",
      "Navegação por temas e linha do tempo",
      "Leitura dos capítulos e ampliação das fotografias"
    ],
    "publicoAlvo": [
      "Secretarias de Cultura e Turismo",
      "Escolas, pesquisadores, historiadores e estudantes",
      "Famílias pioneiras e munícipes",
      "Público geral interessado na história regional"
    ],
    "funcionalidades": [
      {
        "titulo": "Histórias da localidade",
        "descricao": "Fotografias, capítulos e temas convidam o visitante a conhecer a trajetória da comunidade. O site valoriza o acervo como uma experiência de descoberta."
      },
      {
        "titulo": "Linha do tempo",
        "descricao": "Os capítulos aparecem por período, aproximando a história dos lugares e das pessoas. O visitante percorre a formação da localidade em ordem cronológica."
      },
      {
        "titulo": "Pesquisa por temas",
        "descricao": "Fundação, famílias, escolas e urbanização ajudam estudantes e moradores a encontrar os assuntos que procuram. O acervo pode ser explorado por interesse."
      },
      {
        "titulo": "Leitura das histórias",
        "descricao": "Um capítulo reúne narrativa, fotografia e referências em uma página de leitura. Recursos de tamanho de texto e áudio apoiam a exploração do conteúdo."
      }
    ],
    "stack": {
      "frontend": "React, Vite, TypeScript, Tailwind CSS, Tipografia Source Serif 4",
      "backend": "Node.js Express + Fallback PHP REST API",
      "database": "JSON documental estruturado + repositório de mídia versionado",
      "infra": "Docker Multi-stage Dokploy, Testes automatizados Playwright",
      "destaques": [
        "Design vintage sofisticado",
        "Testes em 320/390/768/1280px",
        "Renderizador de lâminas sociais"
      ]
    },
    "destaqueHome": false
  },
  {
    "id": "painel-obras",
    "slug": "painel-obras",
    "nome": "Painel de Obras Públicas",
    "tagline": "Saiba o que avançou e o que precisa de atenção.",
    "categoria": "transparencia",
    "categoriaLabel": "Transparência & Atos",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Acompanhe a carteira de obras por situação e avanço físico. Abra as etapas de execução, consulte os responsáveis e identifique atrasos para orientar a rotina de acompanhamento.",
    "descricaoCompleta": "Acompanhe a carteira de obras por situação e avanço físico. Abra as etapas de execução, consulte os responsáveis e identifique atrasos para orientar a rotina de acompanhamento.",
    "problema": "Relatórios separados tornam difícil enxergar o conjunto das obras e localizar os serviços que precisam de uma providência.",
    "beneficios": [
      "Carteira organizada por situação",
      "Etapas e avanço físico em cada obra",
      "Filtros para acompanhar atrasos e entregas"
    ],
    "publicoAlvo": [
      "Prefeitos, Secretários de Obras e Secretários de Finanças",
      "Engenheiros, arquitetos e fiscais municipais de contratos",
      "Controladoria Geral do Município",
      "Cidadãos e vereadores fiscalizadores"
    ],
    "funcionalidades": [
      {
        "titulo": "Carteira de obras",
        "descricao": "A gestão acompanha 12 obras por situação e avanço físico. A visão da carteira ajuda a escolher o que precisa de acompanhamento mais próximo."
      },
      {
        "titulo": "Etapas da execução",
        "descricao": "A abertura de uma obra apresenta suas etapas e o andamento registrado. A equipe relaciona a visão geral com os serviços que compõem a execução."
      },
      {
        "titulo": "Atenção aos atrasos",
        "descricao": "O filtro destaca obras atrasadas e permite consultar o ponto de atenção. A gestão consegue orientar a reunião de acompanhamento com o histórico disponível."
      },
      {
        "titulo": "Obras concluídas",
        "descricao": "As entregas permanecem consultáveis na carteira. A equipe acompanha o que foi concluído e mantém o registro das etapas da execução."
      }
    ],
    "stack": {
      "frontend": "HTML5, Tailwind CSS, JavaScript modular, Jinja2",
      "backend": "Python 3.12, Flask, Gunicorn, rotinas assíncronas",
      "database": "PostgreSQL 16 com camada de auditoria e triggers",
      "infra": "Docker Compose Dokploy, serviço agendador centi-sync",
      "destaques": [
        "Sincronização contábil Centi",
        "Políticas estritas de fiscal de obra",
        "Detecção de inconsistências financeiras"
      ]
    },
    "destaqueHome": false
  },
  {
    "id": "fila-creche",
    "slug": "fila-creche",
    "nome": "Fila de Creches",
    "tagline": "Da inscrição à vaga, uma fila que a Educação acompanha.",
    "categoria": "educacao",
    "categoriaLabel": "Educação Infantil",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Organize inscrições, classificação, convocações e matrículas em uma rotina única. A equipe confere os pedidos e as famílias acompanham a consulta pública com identificação protegida.",
    "descricaoCompleta": "Organize inscrições, classificação, convocações e matrículas em uma rotina única. A equipe confere os pedidos e as famílias acompanham a consulta pública com identificação protegida.",
    "problema": "Listas separadas dificultam a conferência dos critérios, a convocação das famílias e o acompanhamento da ocupação das vagas.",
    "beneficios": [
      "Classificação e situação de cada inscrição",
      "Critérios e informações reunidos para conferência",
      "Consulta pública com proteção da identificação infantil"
    ],
    "publicoAlvo": [
      "Secretarias Municipais de Educação",
      "Diretoras e Coordenadoras de CMEIs / Creches",
      "Conselho Tutelar e Ministério Público",
      "Mães, pais e responsáveis legais"
    ],
    "funcionalidades": [
      {
        "titulo": "Fila e classificação",
        "descricao": "A Educação consulta inscrições, classificação e situação em uma lista organizada. A apresentação usa o visual atual da aplicação, com identidade municipal genérica."
      },
      {
        "titulo": "Prioridades e filtros",
        "descricao": "A equipe filtra os pedidos para acompanhar prioridades e localizar famílias. A classificação auxilia a análise conforme os critérios configurados."
      },
      {
        "titulo": "Inscrição em detalhe",
        "descricao": "Dados do pedido, composição familiar e critérios ficam reunidos na inscrição. A equipe confere as informações antes de prosseguir com o atendimento."
      },
      {
        "titulo": "Consulta para as famílias",
        "descricao": "A consulta pública permite acompanhar a lista com identificação protegida. A família acompanha o pedido sem expor os dados completos das crianças."
      }
    ],
    "stack": {
      "frontend": "React, Vite, TypeScript, Tailwind CSS",
      "backend": "Node.js, Express, Middleware de privacidade e LGPD",
      "database": "PostgreSQL (com índices únicos parciais para evitar duplicidade de crianças)",
      "infra": "Docker Multi-stage, Dokploy, scripts de teste de persistência",
      "destaques": [
        "Controle de acesso por perfil",
        "Máscara nativa na API",
        "Critérios de classificação"
      ]
    },
    "destaqueHome": false,
    "logoUrl": "/brand/ultimate-logo.webp"
  },
  {
    "id": "gerenciamento-turmas",
    "slug": "gerenciamento-turmas",
    "nome": "Escolinhas e Oficinas",
    "tagline": "Mais vagas ocupadas. Mais participação acompanhada.",
    "categoria": "esporte-cultura",
    "categoriaLabel": "Esporte, Cultura & Memória",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Leve as escolinhas esportivas e oficinas culturais para o portal municipal. Da oferta das turmas à matrícula e à chamada, a secretaria acompanha participantes, responsáveis, horários e frequência.",
    "descricaoCompleta": "Leve as escolinhas esportivas e oficinas culturais para o portal municipal. Da oferta das turmas à matrícula e à chamada, a secretaria acompanha participantes, responsáveis, horários e frequência.",
    "problema": "Inscrições em papel, listas de chamada separadas e informações espalhadas dificultam saber quem está matriculado e quem deixou de participar.",
    "beneficios": [
      "Oferta pública integrada ao site municipal",
      "Turmas, responsáveis e matrículas na mesma rotina",
      "Agenda, chamadas e frequência por participante"
    ],
    "publicoAlvo": [
      "Secretarias Municipais de Esporte e Lazer",
      "Secretarias Municipais de Cultura",
      "Professores, instrutores e coordenadores de modalidades",
      "Alunos matriculados e seus responsáveis"
    ],
    "funcionalidades": [
      {
        "titulo": "Turmas e vagas",
        "descricao": "A coordenação acompanha seis turmas e 144 matrículas em 180 vagas. Modalidade, inscrições e ocupação ficam reunidas no painel integrado ao portal."
      },
      {
        "titulo": "Escolinhas no portal",
        "descricao": "As famílias encontram as modalidades no próprio site municipal. A oferta pública apresenta as turmas e leva aos detalhes para escolher uma atividade."
      },
      {
        "titulo": "Da oferta à inscrição",
        "descricao": "A família consulta idade, local e horários antes de inscrever o participante. A gestão recebe a demanda vinculada à turma escolhida."
      },
      {
        "titulo": "Participantes e responsáveis",
        "descricao": "Na turma de futsal, a secretaria confere os 24 participantes e seus responsáveis. A ocupação das vagas acompanha as matrículas registradas."
      }
    ],
    "stack": {
      "frontend": "Vite, TypeScript, Tailwind CSS, PWA Mobile",
      "backend": "Node.js REST API com integração a bases municipais",
      "database": "PostgreSQL com controle de concorrência",
      "infra": "Docker Dokploy, layouts validados para smartphones",
      "destaques": [
        "Base auditada de 2.396 munícipes",
        "Diário eletrônico no celular",
        "Prevenção de evasão"
      ]
    },
    "destaqueHome": false
  },
  {
    "id": "agendamento-cin",
    "slug": "agendamento-cin",
    "nome": "Agendamento de Serviços",
    "tagline": "O cidadão escolhe o horário. A equipe prepara o atendimento.",
    "categoria": "cidadao",
    "categoriaLabel": "Serviços ao Cidadão",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Apresente os serviços da sua instituição em um portal de agendamento. O cidadão informa seus dados, consulta a disponibilidade e revisa o horário; a equipe acompanha a agenda da unidade.",
    "descricaoCompleta": "Apresente os serviços da sua instituição em um portal de agendamento. O cidadão informa seus dados, consulta a disponibilidade e revisa o horário; a equipe acompanha a agenda da unidade.",
    "problema": "Marcações por telefone e listas manuais tornam difícil distribuir os horários e prever a demanda que chegará à unidade.",
    "beneficios": [
      "Escolha de data e horário pelo cidadão",
      "Conferência dos dados antes da confirmação",
      "Agenda de atendimentos para a equipe da unidade"
    ],
    "publicoAlvo": [
      "Postos Municipais de Emissão de Documentos e Identificação",
      "Secretarias de Cidadania e Atendimento ao Cidadão",
      "Atendentes de guichê e recepcionistas",
      "Munícipes solicitantes da nova Carteira de Identidade Nacional"
    ],
    "funcionalidades": [
      {
        "titulo": "Serviços municipais",
        "descricao": "Um portal de agendamento com atendimento ao cidadão, tributos e assistência social. Esta edição personalizada apresenta serviços municipais de forma genérica."
      },
      {
        "titulo": "Identificação do cidadão",
        "descricao": "Nome, contato e identificação preparam o agendamento. Os dados mostrados são fictícios e servem para demonstrar o preenchimento das etapas."
      },
      {
        "titulo": "Data e horário",
        "descricao": "O cidadão consulta dias e horários disponíveis antes de escolher o atendimento. A agenda apresenta a disponibilidade para organizar a chegada à unidade."
      },
      {
        "titulo": "Conferência do pedido",
        "descricao": "Antes da confirmação, o cidadão revisa os dados e o horário escolhido. O cenário demonstra o fluxo sem registrar um atendimento em uma base real."
      }
    ],
    "stack": {
      "frontend": "React 19, TypeScript, Vite, Tailwind CSS (Design System IBM Carbon)",
      "backend": "Node.js, Express, TypeScript",
      "database": "SQLite WAL transacional com auditoria e rotinas de backup",
      "infra": "Docker Compose, compatível com rede municipal privada",
      "destaques": [
        "Design System profissional Carbon",
        "Mecanismo anti-no-show",
        "Auditoria completa de agendamentos"
      ]
    },
    "destaqueHome": false,
    "logoUrl": "/brand/chapadao-do-ceu.webp"
  },
  {
    "id": "apuracao-eleicoes",
    "slug": "apuracao-eleicoes",
    "nome": "Apuração Paralela",
    "tagline": "Acompanhe os boletins e a cobertura das seções.",
    "categoria": "processos-eleitorais",
    "categoriaLabel": "Processos Eleitorais",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Reúna boletins de urna e consulte os totais por seção em um painel de apuração paralela. O acompanhamento é independente e não substitui o resultado oficial divulgado pelo TSE.",
    "descricaoCompleta": "Reúna boletins de urna e consulte os totais por seção em um painel de apuração paralela. O acompanhamento é independente e não substitui o resultado oficial divulgado pelo TSE.",
    "problema": "Consolidar boletins em listas separadas dificulta acompanhar a cobertura das seções e conferir a origem dos totais.",
    "beneficios": [
      "Mapa das seções registradas e pendentes",
      "Consulta aos totais de cada seção",
      "Histórico e detalhamento dos boletins registrados"
    ],
    "publicoAlvo": [
      "Coligações Partidárias e Candidatos",
      "Fiscais Eleitorais e Comitês de Campanha",
      "Veículos de Comunicação, Emissoras de Rádio e Portais de Notícias",
      "Cidadãos interessados no acompanhamento em tempo real"
    ],
    "funcionalidades": [
      {
        "titulo": "Cobertura das seções",
        "descricao": "O mapa acompanha 24 de 30 seções em um cenário simulado. O painel de apuração paralela informa expressamente que o resultado oficial é divulgado pelo TSE."
      },
      {
        "titulo": "Resultado por seção",
        "descricao": "A seleção de uma seção aproxima os totais do boletim que os originou. Os números apresentados foram criados para demonstrar a interface."
      },
      {
        "titulo": "Conferência do boletim",
        "descricao": "O detalhamento reúne os totais e o texto de origem do boletim demonstrativo. A equipe consegue consultar o registro utilizado na consolidação paralela."
      },
      {
        "titulo": "Histórico de registros",
        "descricao": "A lista apresenta os boletins registrados, suas seções e o momento do lançamento. O histórico ajuda a acompanhar a cobertura do trabalho da equipe."
      }
    ],
    "stack": {
      "frontend": "HTML5 PWA responsivo, WebAssembly, Canvas API",
      "backend": "Node.js 22, Express, driver HTTP/WebSocket",
      "database": "PGlite (banco PostgreSQL embutido local) / PostgreSQL Neon em nuvem",
      "infra": "Vercel Serverless / Dokploy, arquitetura sem recarga de página",
      "destaques": [
        "ZXing WASM 3.1.4 nativo",
        "Totalização matemática do TSE",
        "Tolerância a fotos de baixa resolução"
      ]
    },
    "destaqueHome": false
  },
  {
    "id": "crm-publico",
    "slug": "crm-publico",
    "nome": "Atendimento Municipal — Protótipo",
    "tagline": "Uma conversa para encontrar o caminho do atendimento.",
    "categoria": "cidadao",
    "categoriaLabel": "Serviços ao Cidadão",
    "badgeStatus": "Protótipo navegável",
    "descricaoCurta": "Explore um protótipo navegável de orientação sobre serviços municipais. Respostas simuladas mostram o fluxo de conversa e o pedido de atendimento humano, sem transferência real para uma central.",
    "descricaoCompleta": "Explore um protótipo navegável de orientação sobre serviços municipais. Respostas simuladas mostram o fluxo de conversa e o pedido de atendimento humano, sem transferência real para uma central.",
    "problema": "O cidadão nem sempre sabe qual canal procurar ou quais informações precisa reunir antes de pedir atendimento.",
    "beneficios": [
      "Navegação por assuntos de atendimento",
      "Exemplos locais de orientação ao cidadão",
      "Fluxo demonstrativo de pedido de atendimento humano"
    ],
    "publicoAlvo": [
      "Prefeituras Municipais e Secretarias de Governo",
      "Ouvidorias e Centrais de Atendimento ao Cidadão",
      "Servidores públicos municipais",
      "Munícipes em geral"
    ],
    "funcionalidades": [
      {
        "titulo": "Atendimento por assunto",
        "descricao": "O visitante escolhe o assunto para iniciar uma conversa de orientação municipal. Esta tela pertence a um protótipo navegável com respostas simuladas."
      },
      {
        "titulo": "Orientação sobre serviços",
        "descricao": "Uma conversa demonstra como reunir contexto sobre iluminação pública e orientar o cidadão. As respostas são locais e não acionam sistemas externos."
      },
      {
        "titulo": "Pedido de atendimento humano",
        "descricao": "O protótipo mostra a intenção de encaminhar a conversa a um atendente. Esta demonstração ocorre sem transferência real para uma central de atendimento."
      }
    ],
    "stack": {
      "frontend": "Widget Webchat flutuante + Painel Chatwoot",
      "backend": "Chatwoot, Evolution API, Dify AI Engine",
      "database": "PostgreSQL com extensão vetorial pgvector para busca semântica",
      "infra": "Docker Compose, Dokploy, Redis para mensageria",
      "destaques": [
        "RAG com leis municipais",
        "Transbordo inteligente",
        "Atendimento 24/7"
      ]
    },
    "destaqueHome": false
  },
  {
    "id": "procuradoria-digital",
    "slug": "procuradoria-digital",
    "nome": "Procuradoria Digital",
    "tagline": "Processos, atividades e prazos na rotina da equipe.",
    "categoria": "juridico",
    "categoriaLabel": "Procuradoria & Jurídico",
    "badgeStatus": "Demonstração disponível",
    "descricaoCurta": "Organize o acompanhamento jurídico com visão dos processos, quadro de atividades e consulta aos prazos registrados. Procuradores e assessores compartilham o contexto do trabalho.",
    "descricaoCompleta": "Organize o acompanhamento jurídico com visão dos processos, quadro de atividades e consulta aos prazos registrados. Procuradores e assessores compartilham o contexto do trabalho.",
    "problema": "Prazos e providências distribuídos entre agendas e planilhas dificultam acompanhar responsáveis e pendências de cada processo.",
    "beneficios": [
      "Processos e histórico reunidos para consulta",
      "Quadro de atividades por etapa",
      "Prazos e responsáveis no acompanhamento da equipe"
    ],
    "publicoAlvo": [
      "Procuradores Gerais e Adjuntos do Município",
      "Assessores Jurídicos e Estagiários de Direito",
      "Prefeitos e Secretários Municipais",
      "Varas e Tribunais de Justiça"
    ],
    "funcionalidades": [
      {
        "titulo": "Rotina da Procuradoria",
        "descricao": "Processos, atividades e prazos aparecem no acompanhamento da equipe. A base fictícia permite observar a distribuição do trabalho jurídico."
      },
      {
        "titulo": "Prazo em detalhe",
        "descricao": "A atividade selecionada apresenta contexto e responsável para a análise da equipe. O acompanhamento depende dos registros e da conferência dos profissionais."
      },
      {
        "titulo": "Quadro de atividades",
        "descricao": "O quadro organiza as atividades por etapa. Procuradores e assessores acompanham a distribuição do trabalho e o que precisa avançar."
      },
      {
        "titulo": "Processo e histórico",
        "descricao": "As informações do processo ficam reunidas para consulta da Procuradoria. O cenário mostra demandas fictícias, sem dados de partes ou casos reais."
      }
    ],
    "stack": {
      "frontend": "React 19, Vite 6, TypeScript estrito, Tailwind CSS 4",
      "backend": "Express 4 com Zod, Node.js 24 com SQLite nativo em modo WAL",
      "database": "SQLite persistente com migrations versionadas",
      "infra": "Docker Compose, Vitest para testes de integração",
      "destaques": [
        "Controle fatal de prazos",
        "React 19 + Node 24",
        "Gestão de documentos"
      ]
    },
    "destaqueHome": false
  }
];

export const DIFERENCIAIS_EMPRESA = [
  {
    icon: 'ShieldCheck',
    titulo: 'Engenharia Própria & Código Auditado',
    descricao: 'Não somos revendedores de templates prontos. Desenvolvemos soluções robustas do zero com Next.js, Fastify, Django e PostgreSQL, priorizando integridade matemática, testes e conformidade legal.'
  },
  {
    icon: 'Cpu',
    titulo: 'Arquitetura Moderna & Alta Performance',
    descricao: 'Aplicações conteinerizadas em Docker com orquestração Dokploy, baixa latência, carregamento instantâneo em qualquer rede e suporte a dispositivos móveis desde o primeiro dia.'
  },
  {
    icon: 'Lock',
    titulo: 'Soberania de Dados & Conformidade LGPD',
    descricao: 'Bancos de dados isolados, criptografia rigorosa (SHA-256 e scrypt), histórico imutável de acessos e respeito irrestrito à privacidade dos dados de cidadãos e servidores.'
  },
  {
    icon: 'CheckCircle2',
    titulo: 'Foco no Setor Público e Resultados Reais',
    descricao: 'Sistemas que atendem às exigências de Tribunais de Contas, Ministérios Públicos, Lei de Responsabilidade Fiscal e Lei de Acesso à Informação, com histórico comprovado de implantação.'
  }
];
