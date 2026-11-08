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
  screenshotPrincipal?: string;
  screenshotsGaleria?: string[];
  metricas?: { label: string; valor: string }[];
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
    id: 'tramita',
    slug: 'tramita',
    nome: 'Tramita',
    tagline: 'Gestão documental, protocolo digital e tramitação eletrônica de processos',
    categoria: 'gestao-publica',
    categoriaLabel: 'Gestão Pública',
    badgeStatus: 'Produção Municipal',
    descricaoCurta: 'Elimine o papel na administração pública com tramitação 100% digital, assinatura eletrônica em lote, organograma multinível e portal de autoatendimento ao cidadão.',
    descricaoCompleta: 'O Tramita é uma plataforma corporativa completa desenvolvida especificamente para modernização do fluxo administrativo de prefeituras e autarquias. Integra protocolos gerais, processos administrativos, memorandos, ofícios, circulares e ouvidoria em uma esteira única de trabalho, com máquina de estados determinística, controle rigoroso de prazos e conformidade jurídica integral.',
    problema: 'Processos físicos em papel geram lentidão, perda de documentos, custos elevados com impressões e arquivos, e total opacidade para os interessados acompanharem o andamento de suas solicitações.',
    beneficios: [
      'Economia de até 90% nos custos com papel, toner e transporte físico de documentos',
      'Redução do tempo médio de tramitação de semanas para poucas horas',
      'Assinatura eletrônica com validade jurídica e verificação pública por QR Code',
      'Rastreabilidade total: histórico de cada despacho com autor, data, hora e IP',
      'Portal do Cidadão para abertura e acompanhamento de demandas sem deslocamento à prefeitura'
    ],
    publicoAlvo: [
      'Prefeitos e Secretários Municipais',
      'Setores de Protocolo Geral e Atendimento',
      'Departamentos Jurídicos e de Compras',
      'Servidores de todas as secretarias municipais',
      'Munícipes e empresas fornecedoras'
    ],
    funcionalidades: [
      {
        titulo: 'Central de Ações e KPIs do Setor',
        descricao: 'Painel gerencial com contadores em tempo real, caixas de entrada organizadas por prioridade e filtros dinâmicos de triagem.'
      },
      {
        titulo: 'Catálogo de 101 Serviços Municipais',
        descricao: 'Mapeamento completo de serviços públicos pré-configurados com formulários dinâmicos, documentos exigidos e regras automáticas de encaminhamento.'
      },
      {
        titulo: 'Assinatura Eletrônica Individual e em Lote',
        descricao: 'Assinatura digital de despachos, ofícios e certidões com hash SHA-256 e emissão de folhas de validação com QR Code autêntico.'
      },
      {
        titulo: 'Máquina de Estados e Fluxo Conduzido',
        descricao: 'Transições controladas (Rascunho → Entrada → Em Análise → Pendente de Assinatura → Finalizado → Arquivado) com devolução estruturada ao remetente.'
      },
      {
        titulo: 'Organograma Institucional Multinível',
        descricao: 'Mapeamento hierárquico ilimitado de secretarias, departamentos, diretorias e divisões para roteamento exato de competências.'
      },
      {
        titulo: 'Auditoria de Acessos e Despachos',
        descricao: 'Controle de sigilo documental e registro inalterável de todas as visualizações, downloads e alterações efetuadas em cada processo.'
      }
    ],
    stack: {
      frontend: 'Next.js 16, React 19, Tailwind CSS 4, shadcn/ui',
      backend: 'Fastify 5, TypeScript, Zod 4, Prisma 7',
      database: 'PostgreSQL 16 com particionamento e índices textuais',
      infra: 'Docker Multi-stage, Dokploy, Redis para filas',
      destaques: ['Monorepo pnpm estruturado', 'Validador público por QR Code', 'Sessões HTTP-only com tokens rotativos']
    },
    destaqueHome: true,
    destaqueOrdem: 1,
    logoUrl: '/brand/tramita-logo.png',
    screenshotPrincipal: '/screenshots/login-bioluminescencia.webp',
    screenshotsGaleria: [
      '/screenshots/login-bioluminescencia.webp'
    ],
    metricas: [
      { label: 'Serviços Mapeados', valor: '101+' },
      { label: 'Papel Reduzido', valor: '100%' },
      { label: 'Tempo de Tramitação', valor: '-75%' },
      { label: 'Validação', valor: 'QR Code' }
    ],
    urlExemplo: 'tramita.prefeitura.lan'
  },
  {
    id: 'site-institucional',
    slug: 'site-institucional',
    nome: 'Site Institucional & Transparência',
    tagline: 'Portal municipal moderno, acessível e integrado à Lei de Acesso à Informação',
    categoria: 'transparencia',
    categoriaLabel: 'Transparência & Atos',
    badgeStatus: 'Produção no Dokploy',
    descricaoCurta: 'Presença digital governamental de alta performance com CMS editorial, Portal da Transparência em tempo real, Ouvidoria/e-SIC e bot de auditoria automática.',
    descricaoCompleta: 'Plataforma completa para sites oficiais de prefeituras e câmaras municipais. Une publicação de notícias, agenda oficial, guia de serviços ao cidadão e o Portal da Transparência pública em tempo real, em estrita conformidade com a Lei de Responsabilidade Fiscal e Lei de Acesso à Informação, com auditoria automatizada por IA local.',
    problema: 'Sites governamentais legados são lentos, visualmente defasados, inacessíveis em celulares e não atendem aos critérios dos Tribunais de Contas e Ministérios Públicos para transparência pública.',
    beneficios: [
      'Conformidade com os índices de transparência do TCE e ATRICON',
      'Desempenho nota máxima em SEO e velocidade de carregamento em redes móveis',
      'Módulo e-SIC e Ouvidoria com controle de protocolo, prazos legais e notificações por e-mail',
      'Transparência ativa de receitas, despesas, contratos, licitações, obras e folha',
      'Bot de conformidade e Chromium integrado para auditoria preventiva de links e relatórios'
    ],
    publicoAlvo: [
      'Prefeituras Municipais e Câmaras de Vereadores',
      'Controladorias Internas e Ouvidorias',
      'Assessorias de Comunicação e Imprensa',
      'Cidadãos, jornalistas e órgãos de controle externo'
    ],
    funcionalidades: [
      {
        titulo: 'Portal da Transparência em Tempo Real',
        descricao: 'Consulta pública de receitas, despesas empenhadas/liquidadas/pagas, licitações, contratos e remuneração de servidores com filtros avançados.'
      },
      {
        titulo: 'CMS Editorial Municipal',
        descricao: 'Gerenciador moderno para assessoria de imprensa: notícias com galerias, comunicados, avisos de utilidade pública e banners institucionais.'
      },
      {
        titulo: 'Sistema Integrado e-SIC e Ouvidoria',
        descricao: 'Canal de manifestações (denúncias, elogios, sugestões, reclamações) com protocolo sigiloso, contagem de prazos legais e alertas por e-mail.'
      },
      {
        titulo: 'IA Local de Conformidade e Acessibilidade',
        descricao: 'Worker inteligente com modelo local que audita relatórios, identifica links quebrados e confere a integridade dos dados publicados.'
      },
      {
        titulo: 'Acessibilidade Cidadã (VLibras e Alto Contraste)',
        descricao: 'Padrão e-MAG com opções de redimensionamento tipográfico, paletas de alto contraste e navegação simplificada por teclado.'
      }
    ],
    stack: {
      frontend: 'Next.js 16.4, React 19.3, TypeScript, Tailwind CSS',
      backend: 'Node.js, PostgreSQL 18, Dokploy Runner',
      database: 'PostgreSQL 18 com auditoria relacional',
      infra: 'Docker Multi-stage, Dokploy PaaS, Traefik, Cloudflare Tunnel',
      destaques: ['Worker com Chromium para testes de integridade', 'IA de conformidade com modelo local', 'Autodeploy via Gitea']
    },
    destaqueHome: false,
    logoUrl: '/brand/ultimate.png',
    screenshotPrincipal: '/brand/ultimate-hero.png',
    screenshotsGaleria: [
      '/brand/ultimate-hero.png'
    ],
    metricas: [
      { label: 'Padrão TCE', valor: '100%' },
      { label: 'Acesso Mobile', valor: 'Responsivo' },
      { label: 'Banco Oficial', valor: 'PostgreSQL 18' },
      { label: 'Conformidade', valor: 'Auditado por IA' }
    ],
    urlExemplo: 'site.prefeitura.lan'
  },
  {
    id: 'progressao',
    slug: 'progressao',
    nome: 'Progressão Funcional',
    tagline: 'Gestão estratégica de planos de carreira, antiguidade e qualificação de servidores',
    categoria: 'gestao-publica',
    categoriaLabel: 'Gestão Pública',
    badgeStatus: 'Produção Municipal',
    descricaoCurta: 'Controle rigoroso dos planos de carreira dos servidores públicos. Cálculos automáticos de interstício, semáforo de 120 dias, junta digital de certidões e conformidade com a LRF.',
    descricaoCompleta: 'O Sistema de Progressão Funcional informatiza o ciclo de evolução de carreira dos servidores públicos municipais (progressão por antiguidade e qualificação funcional, regido por Leis Complementares). Substitui planilhas manuais propensas a erros por um processo guiado por etapas, cálculo automático de prazos, controle do limite prudencial da folha e auditoria integral de atos.',
    problema: 'A concessão manual de progressões gera passivos trabalhistas astronômicos por atraso, cálculos incorretos de interstícios, extravio de certificados e decisões sem previsão orçamentária.',
    beneficios: [
      'Eliminação de passivos retroativos por perda de prazos de requerimentos',
      'Semáforo visual de 120 dias alertando a proximidade da expiração do prazo legal',
      'Controle em tempo real do Limite Prudencial da Lei de Responsabilidade Fiscal',
      'Assinatura eletrônica e hash SHA-256 em todos os laudos, pareceres e portarias',
      'Histórico inalterável de todas as decisões tomadas pela Comissão Permanente e Prefeito'
    ],
    publicoAlvo: [
      'Secretarias de Administração e Gestão de Pessoas (RH)',
      'Comissões Permanentes de Avaliação de Carreira',
      'Procuradoria Jurídica Municipal',
      'Prefeitos e Ordenadores de Despesa',
      'Servidores públicos efetivos'
    ],
    funcionalidades: [
      {
        titulo: 'Ficha Funcional Completa e Linha do Tempo',
        descricao: 'Visão 360° do servidor: data de posse, vínculos, designações, ocorrências dos últimos anos, títulos e histórico de evolução salarial.'
      },
      {
        titulo: 'Autuação Guiada em Etapas com Semáforo',
        descricao: 'Fluxo passo a passo: Protocolo → Autuação do RH → Análise de Títulos → Avaliação da Comissão → Parecer Jurídico → Homologação pelo Prefeito.'
      },
      {
        titulo: 'Leitor Inteligente do Plano de Cargos e Salários',
        descricao: 'Mapeamento automatizado dos padrões de vencimento, interstícios de anos e tabela de cursos aceitos para progressão por qualificação.'
      },
      {
        titulo: 'Junta Digital com Hash SHA-256',
        descricao: 'Upload e carimbo digital em certidões, diplomas e folhas de processo, garantindo autenticidade e impossibilidade de substituição fraudulenta.'
      },
      {
        titulo: 'Controle de Prazos, Feriados e Suspensões',
        descricao: 'Cálculo de dias úteis considerando feriados nacionais e municipais automáticos, com registro de renúncias, ciências e suspensões.'
      },
      {
        titulo: 'Geração Automática de Portarias e Certidões',
        descricao: 'Emissão automatizada dos documentos oficiais com numeração sequencial e texto padronizado prontos para publicação no Diário Oficial.'
      }
    ],
    stack: {
      frontend: 'Django Templates modernos, Tailwind CSS, Componentes responsivos',
      backend: 'Python 3.12, Django 5 com arquitetura modular',
      database: 'PostgreSQL 16 com auditoria de registros e exclusão lógica',
      infra: 'Docker Compose com proxy Caddy (HTTPS automático)',
      destaques: ['Cobertura de testes com pytest e ruff', 'Histórico completo de alterações com IP e autor', 'Semáforo de prazos de 120 dias']
    },
    destaqueHome: true,
    destaqueOrdem: 2,
    logoUrl: '/brand/logo-progressao.webp',
    screenshotPrincipal: '/brand/logo-progressao.webp',
    screenshotsGaleria: [
      '/brand/logo-progressao.webp'
    ],
    metricas: [
      { label: 'Passivos Evitados', valor: 'Zero Multas' },
      { label: 'Controle LRF', valor: 'Em Tempo Real' },
      { label: 'Segurança', valor: 'SHA-256' },
      { label: 'Semáforo Legal', valor: '120 Dias' }
    ],
    urlExemplo: 'progressao.prefeitura.lan'
  },
  {
    id: 'diario-oficial',
    slug: 'diario-oficial',
    nome: 'Diário Oficial Eletrônico (DOE)',
    tagline: 'Diagramação, certificação digital e consulta pública de atos oficiais',
    categoria: 'transparencia',
    categoriaLabel: 'Transparência & Atos',
    badgeStatus: 'Produção Ativa',
    descricaoCurta: 'Modernize as publicações municipais com fluxo editorial completo, reserva automática de numeração de leis, assinatura digital ICP-Brasil e busca textual de atos.',
    descricaoCompleta: 'Solução robusta e certificada para publicação eletrônica de leis, decretos, portarias, editais e extratos contratuais. Reduz a zero os custos de impressão gráfica de cadernos oficiais, oferecendo leitura interativa rápida no navegador, download de edições assinadas e motor de busca para consultas imediatas por munícipes e advogados.',
    problema: 'Publicação impressa de diários oficiais gera custos estratosféricos mensais, atrasos na vigência de leis e enorme dificuldade de busca histórica pelos cidadãos.',
    beneficios: [
      'Economia de centenas de milhares de reais anuais com impressões em gráficas',
      'Vigência imediata de leis e atos assim que a edição é homologada e assinada',
      'Assinatura digital compatível com os padrões da ICP-Brasil',
      'Motor de busca avançado por termo, número do ato, órgão emissor ou período',
      'Leitor digital otimizado para celulares, tablets e computadores'
    ],
    publicoAlvo: [
      'Gabinetes de Prefeitos e Secretarias de Governo',
      'Setores de Atos Oficiais e Redação Legislativa',
      'Servidores responsáveis pela publicação de editais e licitações',
      'Advogados, concurseiros e cidadãos'
    ],
    funcionalidades: [
      {
        titulo: 'Fluxo Editorial com Aprovação Multinível',
        descricao: 'Ambiente controlado de redação: rascunho pelo setor de origem, revisão técnica e jurídica, aprovação final e fechamento da edição.'
      },
      {
        titulo: 'Reserva Inteligente de Numeração de Leis',
        descricao: 'Prevenção de duplicidades ou lacunas na numeração de Leis Ordinárias, Leis Complementares, Decretos e Portarias.'
      },
      {
        titulo: 'Geração Automatizada de Caderno Oficial em PDF',
        descricao: 'Diagramação automática com cabeçalhos oficiais, sumário interativo, paginação precisa e carimbo de certificação digital.'
      },
      {
        titulo: 'Leitor Digital Interativo (Web & Mobile)',
        descricao: 'Visualizador leve com navegação por capítulos, zoom, compartilhamento direto de matérias e busca por palavras-chave dentro do ato.'
      },
      {
        titulo: 'Consulta Pública com Histórico Permanente',
        descricao: 'Repositório de edições anteriores com pesquisa por data, palavra-chave ou secretaria emissora.'
      }
    ],
    stack: {
      frontend: 'React, Next.js, Tailwind CSS, Leitor Web responsivo',
      backend: 'Node.js, Express, Prisma ORM',
      database: 'PostgreSQL 16 com índices de busca textual',
      infra: 'Docker Compose, geração de PDF headless',
      destaques: ['Captura e leitura em 320/390/768/desktop', 'Integração ICP-Brasil', 'Diagramador automático de colunas']
    },
    destaqueHome: true,
    destaqueOrdem: 3,
    logoUrl: '/brand/ultimate-logo-light.png',
    screenshotPrincipal: '/screenshots/doe-desktop.png',
    screenshotsGaleria: [
      '/screenshots/doe-desktop.png',
      '/screenshots/doe-mobile-reader.png',
      '/screenshots/doe-768.png',
      '/screenshots/revisao-1.png'
    ],
    metricas: [
      { label: 'Custo de Gráfica', valor: 'R$ 0,00' },
      { label: 'Busca Textual', valor: 'Instantânea' },
      { label: 'Certificação', valor: 'ICP-Brasil' },
      { label: 'Dispositivos', valor: '100% Responsivo' }
    ],
    urlExemplo: 'doe.prefeitura.lan'
  },
  {
    id: 'ranking-xadrez',
    slug: 'ranking-xadrez',
    nome: 'Ranking de Xadrez & Torneios',
    tagline: 'Emparceiramento suíço holandês, cálculo de rating e gestão esportiva',
    categoria: 'esporte-cultura',
    categoriaLabel: 'Esporte, Cultura & Memória',
    badgeStatus: 'Produção Concluída',
    descricaoCurta: 'Gestão profissional de competições enxadrísticas com algoritmo suíço holandês determinístico, ranking permanente por rating e perfil detalhado do atleta.',
    descricaoCompleta: 'Plataforma especializada para federações, secretarias de esportes e clubes de xadrez. Automatiza emparceiramentos de torneios eliminatórios e suíços com critérios oficiais internacionais (FIDE), gerencia desafios quinzenais, computa rating histórico e oferece visão computacional integrada para conferência de presença e credenciamento.',
    problema: 'Gerenciar torneios e rankings em planilhas ou sistemas legados resulta em emparceiramentos enviesados, erros em critérios de desempate e perda do histórico esportivo dos atletas.',
    beneficios: [
      'Emparceiramento suíço holandês determinístico sem favorecimentos',
      'Critérios oficiais de desempate: Confronto Direto, Buchholz Cut 1 e Buchholz Total',
      'Suporte a Torneios para Ranking (valendo rating) e Torneios Livres (amistosos)',
      'Desafios quinzenais automatizados por faixas de ranking',
      'Perfis públicos dos enxadristas com gráfico de evolução de rating e histórico de partidas'
    ],
    publicoAlvo: [
      'Secretarias Municipais de Esporte e Juventude',
      'Clubes, Associações de Xadrez e Escolas',
      'Organizadores e Árbitros de Torneios',
      'Atletas e comunidade enxadrística'
    ],
    funcionalidades: [
      {
        titulo: 'Emparceiramento Suíço Holandês Determinístico',
        descricao: 'Algoritmo que equilibra cores de peças (brancas/pretas), evita confrontos repetidos e aplica regras estritas de bye.'
      },
      {
        titulo: 'Auditoria de Torneios e Rodadas Bloqueadas',
        descricao: 'Bloqueio automático de rodadas anteriores após homologação de resultados, mantendo imutabilidade dos dados.'
      },
      {
        titulo: 'Desafios Quinzenais por Faixas de Habilidade',
        descricao: 'Mapeamento dinâmico de confrontos entre atletas de forças equivalentes para manter o ranking vivo e competitivo.'
      },
      {
        titulo: 'Recálculo Idempotente de Estatísticas',
        descricao: 'Motor que reconstrói com precisão o histórico de vitórias, empates e derrotas a partir de partidas validadas.'
      },
      {
        titulo: 'Modelos de Visão Computacional para Credenciamento',
        descricao: 'Módulo com human.js e modelos ONNX (sface) para biometria e verificação anti-spoofing em torneios presenciais.'
      }
    ],
    stack: {
      frontend: 'Next.js 15+, React 19, TypeScript, Tailwind CSS',
      backend: 'Next.js App Router API, SQLite WAL de alta performance',
      database: 'SQLite persistente com rotinas transacionais',
      infra: 'Vercel / Dokploy Docker, WASM para inferência biométrica',
      destaques: ['Algoritmo FIDE Swiss holandês', 'Regulamento oficial em PDF', 'Modelos ONNX embarcados']
    },
    destaqueHome: false,
    logoUrl: '/brand/ultimate-claro.png',
    screenshotPrincipal: '/brand/ultimate-claro.png',
    metricas: [
      { label: 'Emparceiramento', valor: 'Suíço Holandês' },
      { label: 'Desempates', valor: 'Buchholz Cut 1' },
      { label: 'Rating', valor: 'Permanente' },
      { label: 'Biometria', valor: 'Anti-spoofing' }
    ],
    urlExemplo: 'xadrez.prefeitura.lan'
  },
  {
    id: 'memorias-chapadao',
    slug: 'memorias-chapadao',
    nome: 'Memórias de Chapadão do Céu',
    tagline: 'Acervo histórico, preservação cultural e resgate documental de pioneiros',
    categoria: 'esporte-cultura',
    categoriaLabel: 'Esporte, Cultura & Memória',
    badgeStatus: 'Auditado / Concluído',
    descricaoCurta: 'Museu e acervo digital interativo que resgata e imortaliza a colonização, causos, personagens e famílias pioneiras com experiência de leitura editorial de alto padrão.',
    descricaoCompleta: 'Desenvolvido para preservar o patrimônio imaterial e histórico do município. Apresenta crônicas minuciosamente reconstruídas a partir de documentos originais, fotografias restauradas em alta resolução, árvores genealógicas de pioneiros e linha do tempo de acontecimentos que moldaram a cidade.',
    problema: 'Documentos históricos, relatos orais de fundadores e fotografias analógicas antigas se perdem com o tempo sem uma plataforma digna de catalogação pública e preservação.',
    beneficios: [
      'Preservação perene da memória e identidade cultural do município para as futuras gerações',
      'Leitor de histórias imersivo com tipografia refinada (Source Serif 4) e citações reais',
      'Acervo fotográfico histórico catalogado com legendas e créditos preservados',
      'Motor de geração de carrosséis visuais para redes sociais a partir dos textos históricos',
      'Testes ponta a ponta com Playwright em resoluções de smartphone, tablet e desktop'
    ],
    publicoAlvo: [
      'Secretarias de Cultura e Turismo',
      'Escolas, pesquisadores, historiadores e estudantes',
      'Famílias pioneiras e munícipes',
      'Público geral interessado na história regional'
    ],
    funcionalidades: [
      {
        titulo: 'Leitor Editorial Imersivo',
        descricao: 'Interface de leitura sem distrações com controles de tamanho de fonte, suporte a temas e layout que valoriza fotografias históricas.'
      },
      {
        titulo: 'Catalogação de Histórias e Personagens',
        descricao: 'Estruturação por capítulos temáticos: desbravamento, primeiras lavouras, emancipação política e personalidades marcantes.'
      },
      {
        titulo: 'Gerador de Lâminas e Carrosséis Sociais',
        descricao: 'Renderizador automatizado que converte crônicas em carrosséis visuais para Instagram com formatação padronizada.'
      },
      {
        titulo: 'Painel de Configuração com Proteção por PIN',
        descricao: 'Área restrita simplificada para curadores adicionarem novas memórias e corrigirem textos sem complexidade técnica.'
      }
    ],
    stack: {
      frontend: 'React, Vite, TypeScript, Tailwind CSS, Tipografia Source Serif 4',
      backend: 'Node.js Express + Fallback PHP REST API',
      database: 'JSON documental estruturado + repositório de mídia versionado',
      infra: 'Docker Multi-stage Dokploy, Testes automatizados Playwright',
      destaques: ['Design vintage sofisticado', 'Testes em 320/390/768/1280px', 'Renderizador de lâminas sociais']
    },
    destaqueHome: false,
    screenshotPrincipal: '/screenshots/memorias-acervo.jpg',
    screenshotsGaleria: [
      '/screenshots/memorias-acervo.jpg'
    ],
    metricas: [
      { label: 'Capítulos Históricos', valor: '20+ Volumes' },
      { label: 'Tipografia', valor: 'Editorial' },
      { label: 'Testes E2E', valor: 'Playwright' },
      { label: 'Preservação', valor: 'Digital Permanente' }
    ],
    urlExemplo: 'memorias.chapadaodoceu.com'
  },
  {
    id: 'painel-obras',
    slug: 'painel-obras',
    nome: 'Painel de Obras Públicas',
    tagline: 'Acompanhamento físico-financeiro de obras e integração contábil com ERP Centi',
    categoria: 'transparencia',
    categoriaLabel: 'Transparência & Atos',
    badgeStatus: 'Produção / Integrado',
    descricaoCurta: 'Transparência absoluta e controle de engenharia em obras públicas. Unificação automática com empenhos do ERP Centi, boletins de medição com fotos e avanço físico real.',
    descricaoCompleta: 'O Painel de Obras conecta o planejamento da engenharia ao controle orçamentário da prefeitura. Enquanto sistemas fiscais acompanham apenas o desembolso financeiro, o Painel registra cada boletim de medição física com laudos técnicos, relatórios fotográficos e percentuais acumulados, permitindo que a população e os órgãos de controle auditem a execução real de cada projeto.',
    problema: 'A divergência entre o valor financeiro pago a empreiteiras e o avanço físico real das obras é a principal causa de obras paralisadas e apontamentos em Tribunais de Contas.',
    beneficios: [
      'Alerta imediato quando o valor pago na contabilidade supera a medição física realizada',
      'Sincronização automática com a API da Centi (empenhos, contratos, aditivos e credores)',
      'Upload e guarda permanente de relatórios fotográficos e boletins de medição em PDF',
      'Importação automática via pasta compartilhada de engenharia',
      'Portal público com mapa de obras, filtros por secretaria e barra de progresso transparente'
    ],
    publicoAlvo: [
      'Prefeitos, Secretários de Obras e Secretários de Finanças',
      'Engenheiros, arquitetos e fiscais municipais de contratos',
      'Controladoria Geral do Município',
      'Cidadãos e vereadores fiscalizadores'
    ],
    funcionalidades: [
      {
        titulo: 'Sincronização e Unificação Inteligente Centi',
        descricao: 'Rotina que consulta a API da Centi, sugere obras correspondentes por similaridade e unifica dados orçamentários sem duplicidade.'
      },
      {
        titulo: 'Gestão de Boletins de Medição Física',
        descricao: 'Cadastro numerado com data, período, percentual acumulado, valor medido e anexação de múltiplos PDFs comprobatórios.'
      },
      {
        titulo: 'Rascunhos de Medição por Pasta Compartilhada',
        descricao: 'Engenheiros podem depositar laudos em pastas de rede identificadas pelo ID da Centi para entrada automática como rascunho.'
      },
      {
        titulo: 'Auditoria de Modificações e Exclusão Lógica',
        descricao: 'Registro detalhado de quem incluiu ou retificou cada medição, impedindo deleções definitivas e preservando histórico.'
      },
      {
        titulo: 'API para o Portal da Transparência',
        descricao: 'Endpoint seguro consumido pelo site oficial para exibir a execução física precisa em cards e modais informativos.'
      }
    ],
    stack: {
      frontend: 'HTML5, Tailwind CSS, JavaScript modular, Jinja2',
      backend: 'Python 3.12, Flask, Gunicorn, rotinas assíncronas',
      database: 'PostgreSQL 16 com camada de auditoria e triggers',
      infra: 'Docker Compose Dokploy, serviço agendador centi-sync',
      destaques: ['Sincronização contábil Centi', 'Políticas estritas de fiscal de obra', 'Detecção de inconsistências financeiras']
    },
    destaqueHome: false,
    screenshotPrincipal: '/brand/ultimate-hero.png',
    metricas: [
      { label: 'Integração ERP', valor: 'Centi Oficial' },
      { label: 'Avanço Físico', valor: 'Boletins & Fotos' },
      { label: 'Alertas', valor: 'Pago x Medido' },
      { label: 'Auditoria', valor: 'Inalterável' }
    ],
    urlExemplo: 'obras.prefeitura.lan'
  },
  {
    id: 'fila-creche',
    slug: 'fila-creche',
    nome: 'Fila de Creche Transparente',
    tagline: 'Gestão de vagas e fila de espera na educação infantil com conformidade LGPD',
    categoria: 'educacao',
    categoriaLabel: 'Educação Infantil',
    badgeStatus: 'Produção / LGPD Auditada',
    descricaoCurta: 'Gestão justa e transparente da lista de espera para creches municipais. Pontuação por critérios sociais, anonimização pública de dados infantis e chamadas auditadas.',
    descricaoCompleta: 'Sistema especializado para secretarias de educação que organiza as solicitações de vagas em Centros Municipais de Educação Infantil (CMEIs). Aplica critérios legais objetivos (mães trabalhadoras, vulnerabilidade socioeconômica, irmãos na mesma unidade) e disponibiliza consulta pública que respeita integralmente a LGPD, garantindo confiança e justiça na distribuição de vagas.',
    problema: 'Filas de creche sem transparência geram desconfiança popular, denúncias de favorecimento e constantes notificações do Ministério Público e Conselho Tutelar.',
    beneficios: [
      'Fim das filas físicas de madrugada nas portas das escolas para conseguir vagas',
      'Cumprimento rigoroso da LGPD com mascaramento de nomes de crianças e dados de responsáveis',
      'Pontuação automática auditável baseada em critérios sociais comprovados',
      'Histórico seguro com criptografia scrypt e auditoria de cada chamada e lotação realizada',
      'Redução drástica de judicializações por falta de vagas na educação infantil'
    ],
    publicoAlvo: [
      'Secretarias Municipais de Educação',
      'Diretoras e Coordenadoras de CMEIs / Creches',
      'Conselho Tutelar e Ministério Público',
      'Mães, pais e responsáveis legais'
    ],
    funcionalidades: [
      {
        titulo: 'Consulta Pública Anonimizada (LGPD)',
        descricao: 'Exibição da posição na fila sem expor a criança: exibe apenas iniciais, mês/ano de nascimento, faixa etária e critérios atendidos.'
      },
      {
        titulo: 'Critérios Automatizados de Prioridade',
        descricao: 'Algoritmo de ordenação que pondera trabalho materno, programas sociais de transferência de renda e laudos de vulnerabilidade.'
      },
      {
        titulo: 'Gestão de Turmas e Capacidade por Unidade',
        descricao: 'Cadastro de berçários e maternais por escola com limites de vagas e convocação direta com prazo para matrícula.'
      },
      {
        titulo: 'Autenticação e Sessões Blindadas',
        descricao: 'Controle de acesso do operador escolar com hash scrypt, cookies HMAC e término automático de sessões ao alterar credenciais.'
      },
      {
        titulo: 'Backup e Restauração Transacional',
        descricao: 'Exportação e importação de dados em transação única com checagem de integridade das inscrições ativas.'
      }
    ],
    stack: {
      frontend: 'React, Vite, TypeScript, Tailwind CSS',
      backend: 'Node.js, Express, Middleware de privacidade e LGPD',
      database: 'PostgreSQL (com índices únicos parciais para evitar duplicidade de crianças)',
      infra: 'Docker Multi-stage, Dokploy, scripts de teste de persistência',
      destaques: ['Auditoria de segurança zero vulnerabilidades', 'Máscara nativa na API', 'Conformidade Ministério Público']
    },
    destaqueHome: false,
    logoUrl: '/brand/ultimate-logo.webp',
    screenshotPrincipal: '/brand/ultimate-logo.webp',
    metricas: [
      { label: 'Privacidade', valor: '100% LGPD' },
      { label: 'Critérios', valor: 'Automáticos' },
      { label: 'Transparência', valor: 'Consulta Web' },
      { label: 'Segurança', valor: 'Hash scrypt' }
    ],
    urlExemplo: 'creche.prefeitura.lan'
  },
  {
    id: 'gerenciamento-turmas',
    slug: 'gerenciamento-turmas',
    nome: 'Gerenciamento de Turmas (Esporte & Cultura)',
    tagline: 'Gestão de escolinhas esportivas, oficinas culturais e diário de classe eletrônico',
    categoria: 'esporte-cultura',
    categoriaLabel: 'Esporte, Cultura & Memória',
    badgeStatus: 'Mapeado & Estruturado',
    descricaoCurta: 'Controle de alunos, modalidades esportivas, oficinas culturais e frequência com geolocalização por celular dos professores e relatórios de execução.',
    descricaoCompleta: 'Plataforma para secretarias municipais de esporte e cultura acompanharem o funcionamento de escolinhas esportivas (futebol, vôlei, basquete, judô, xadrez) e oficinas culturais (música, dança, teatro). Permite matrículas, controle de vagas, lista de espera, registro de presença em sala de aula pelo celular do professor e emissão de carteirinhas de alunos.',
    problema: 'Falta de controle sobre a frequência real dos alunos nas escolinhas públicas, impossibilidade de comprovar a prestação de contas de professores e turmas com vagas ociosas enquanto há munícipes esperando.',
    beneficios: [
      'Diário de presença eletrônico com validação por geolocalização no horário da aula',
      'Mapeamento completo de turmas ativas, vagas totais e percentual de ocupação',
      'Controle rigoroso de autorizações de responsáveis legais e atestados médicos de aptidão',
      'Emissão de carteirinhas digitais para os atletas e alunos das oficinas',
      'Relatórios consolidados de frequência para prestação de contas de convênios e ICMS Esportivo'
    ],
    publicoAlvo: [
      'Secretarias Municipais de Esporte e Lazer',
      'Secretarias Municipais de Cultura',
      'Professores, instrutores e coordenadores de modalidades',
      'Alunos matriculados e seus responsáveis'
    ],
    funcionalidades: [
      {
        titulo: 'Gestão Ampla de 215 Turmas em 19 Modalidades',
        descricao: 'Cadastro estruturado de escolinhas e oficinas com divisão por faixa etária, naipe, dias da semana e locais de aula (ginásios, campos, centros culturais).'
      },
      {
        titulo: 'Chamada Eletrônica Mobile pelo Professor',
        descricao: 'Interface pensada para smartphone que permite ao instrutor marcar presenças e faltas em poucos toques à beira da quadra.'
      },
      {
        titulo: 'Controle de Faltas e Reassociação de Vagas',
        descricao: 'Identificação de alunos com faltas recorrentes e liberação automática de vaga para a lista de espera cadastrada.'
      },
      {
        titulo: 'Aprovação de Documentos e Laudos Médicos',
        descricao: 'Fila de conferência de atestados de aptidão física e termos de responsabilidade antes da confirmação da matrícula.'
      },
      {
        titulo: 'Conferência Pública de Carteirinha por QR Code',
        descricao: 'Carteirinha do aluno com QR Code para validação rápida da matrícula em competições e eventos oficiais.'
      }
    ],
    stack: {
      frontend: 'Vite, TypeScript, Tailwind CSS, PWA Mobile',
      backend: 'Node.js REST API com integração a bases municipais',
      database: 'PostgreSQL com controle de concorrência',
      infra: 'Docker Dokploy, layouts validados para smartphones',
      destaques: ['Base auditada de 2.396 munícipes', 'Diário eletrônico no celular', 'Prevenção de evasão']
    },
    destaqueHome: false,
    screenshotPrincipal: '/screenshots/celular_turmas.png',
    screenshotsGaleria: [
      '/screenshots/celular_turmas.png',
      '/screenshots/esporte-cultura-1440.png',
      '/screenshots/esporte-cultura-768.png',
      '/screenshots/esporte-cultura-390.png'
    ],
    metricas: [
      { label: 'Turmas Mapeadas', valor: '215 Turmas' },
      { label: 'Alunos Ativos', valor: '1.511 Alunos' },
      { label: 'Modalidades', valor: '19 Esportes' },
      { label: 'Chamada', valor: 'Pelo Celular' }
    ],
    urlExemplo: 'esporte.prefeitura.lan'
  },
  {
    id: 'agendamento-cin',
    slug: 'agendamento-cin',
    nome: 'Agendamento de Serviços (CIN)',
    tagline: 'Agendamento de atendimentos públicos, emissão de RG/CIN e triagem cidadã',
    categoria: 'cidadao',
    categoriaLabel: 'Serviços ao Cidadão',
    badgeStatus: 'Interface Moderna Concluída',
    descricaoCurta: 'Fim das filas nos postos de identificação municipal. Agendamento digital de 1ª e 2ª via da CIN com validação de CPF, controle anti-faltas e painel de guichê.',
    descricaoCompleta: 'Solução desenvolvida para organizar e modernizar o atendimento ao cidadão nos postos municipais do Poupatempo / Vapt-Vupt e órgãos emissores da Carteira de Identidade Nacional (CIN). Guia o cidadão sobre todos os documentos obrigatórios antes de ir ao posto, distribui os atendimentos por horários definidos e gerencia o fluxo de atendimento presencial.',
    problema: 'Cidadãos aguardam horas em filas presenciais desorganizadas ou chegam ao posto sem os documentos indispensáveis (certidão de nascimento com averbação, CPF regular), perdendo a viagem e sobrecarregando os atendentes.',
    beneficios: [
      'Eliminação total de filas de espera na calçada e aglomerações no prédio público',
      'Redução drástica de atendimentos frustrados por falta de documentação adequada',
      'Sistema de bloqueio temporário por faltas repetidas (anti-no-show) garantindo vagas a quem realmente precisa',
      'Consulta e cancelamento autônomo pelo munícipe a qualquer hora do dia ou da noite',
      'Painel em tempo real para os atendentes chamarem os próximos da lista e registrarem o check-in'
    ],
    publicoAlvo: [
      'Postos Municipais de Emissão de Documentos e Identificação',
      'Secretarias de Cidadania e Atendimento ao Cidadão',
      'Atendentes de guichê e recepcionistas',
      'Munícipes solicitantes da nova Carteira de Identidade Nacional'
    ],
    funcionalidades: [
      {
        titulo: 'Guia Interativo de Requisitos e Documentação',
        descricao: 'Apresentação clara das regras por tipo de serviço (1ª via gratuita, 2ª via, alteração de estado civil, certidão de casamento averbada).'
      },
      {
        titulo: 'Formulário Inteligente com Validação de CPF',
        descricao: 'Validação matemática de CPF, preenchimento assistido e confirmação imediata com geração de protocolo e comprovante de agendamento.'
      },
      {
        titulo: 'Grade de Horários com Bloqueio de Concorrência',
        descricao: 'Configuração de janelas de atendimento, quantidade de guichês simultâneos e minutos por consulta sem risco de agendamentos duplicados.'
      },
      {
        titulo: 'Algoritmo Anti-Faltas (No-Show Lock)',
        descricao: 'Detecção de ausências recorrentes sem cancelamento prévio, aplicando trava temporária para evitar reservas especulativas.'
      },
      {
        titulo: 'Painel da Recepção e Triagem',
        descricao: 'Interface de guichê para recepcionistas confirmarem a chegada do cidadão, registrarem o atendimento ou marcarem ausência.'
      }
    ],
    stack: {
      frontend: 'React 19, TypeScript, Vite, Tailwind CSS (Design System IBM Carbon)',
      backend: 'Node.js, Express, TypeScript',
      database: 'SQLite WAL transacional com auditoria e rotinas de backup',
      infra: 'Docker Compose, compatível com rede municipal privada',
      destaques: ['Design System profissional Carbon', 'Mecanismo anti-no-show', 'Auditoria completa de agendamentos']
    },
    destaqueHome: false,
    logoUrl: '/brand/chapadao-do-ceu.webp',
    screenshotPrincipal: '/brand/ultimate-hero.png',
    metricas: [
      { label: 'Filas no Posto', valor: 'Eliminadas' },
      { label: 'Documentação', valor: 'Validada Prévia' },
      { label: 'Controle', valor: 'Por Protocolo' },
      { label: 'Design', valor: 'IBM Carbon' }
    ],
    urlExemplo: 'cin.prefeitura.lan'
  },
  {
    id: 'apuracao-eleicoes',
    slug: 'apuracao-eleicoes',
    nome: 'Apuração Paralela de Eleições',
    tagline: 'Auditoria e totalização de votos por leitura de QR Code dos Boletins de Urna (BU)',
    categoria: 'processos-eleitorais',
    categoriaLabel: 'Processos Eleitorais',
    badgeStatus: 'Produção / Testado em Campo',
    descricaoCurta: 'Auditoria eleitoral independente e totalização em tempo real através da leitura instantânea dos QR Codes dos Boletins de Urna oficiais com WebAssembly.',
    descricaoCompleta: 'Plataforma de alta precisão desenvolvida para auditoria paralela e totalização rápida de votos em pleitos municipais. Fiscais e cidadãos escaneiam os QR Codes oficiais impressos no encerramento de cada urna eletrônica; o sistema decodifica instantaneamente os dados criptografados, totaliza os votos para prefeito e vereadores e atualiza os placares a cada 8 segundos.',
    problema: 'A espera pela divulgação oficial dos resultados pela justiça eleitoral gera ansiedade, insegurança jurídica e desconfiança entre partidos e munícipes.',
    beneficios: [
      'Conhecimento do resultado final da eleição municipal até horas antes do término da apuração centralizada',
      'Decodificação ultra-rápida mesmo em fotos com baixa iluminação ou comprimidas via WhatsApp',
      'Validação automática de todas as somas de votos nominais, votos de legenda, brancos e nulos',
      'Prevenção matemática de duplicidades ou inclusão indevida de seções eleitorais de outras zonas',
      'Painel público responsivo em tempo real acessível simultaneamente por milhares de munícipes'
    ],
    publicoAlvo: [
      'Coligações Partidárias e Candidatos',
      'Fiscais Eleitorais e Comitês de Campanha',
      'Veículos de Comunicação, Emissoras de Rádio e Portais de Notícias',
      'Cidadãos interessados no acompanhamento em tempo real'
    ],
    funcionalidades: [
      {
        titulo: 'Leitor ZXing WebAssembly de Alta Performance',
        descricao: 'Módulo WASM embarcado que lê QR Codes densos de BU em menos de 0,3s, aplicando reduções de ruído e ampliação inteligente.'
      },
      {
        titulo: 'Parser Estrito das Regras do TSE',
        descricao: 'Leitura e validação dos cabeçalhos oficiais: número da urna, seção, zona eleitoral, município, comparecimento e votos por cargo.'
      },
      {
        titulo: 'Sincronização em Tempo Real (8 Segundos)',
        descricao: 'Atualização contínua dos totais de votos sem necessidade de recarregar a página, com suporte a conexões móveis fracas.'
      },
      {
        titulo: 'Detecção de Seções Agregadas e Prevenção de Fraude',
        descricao: 'Chave única criptográfica no banco que rejeita somas duplicadas e avisa instantaneamente se uma urna já foi lançada.'
      },
      {
        titulo: 'Modo Offline e Fila Local de Transmissão',
        descricao: 'Fiscais podem bater fotos e ler BUs em locais sem internet; as leituras ficam guardadas no navegador e sobem ao retomar sinal.'
      }
    ],
    stack: {
      frontend: 'HTML5 PWA responsivo, WebAssembly, Canvas API',
      backend: 'Node.js 22, Express, driver HTTP/WebSocket',
      database: 'PGlite (banco PostgreSQL embutido local) / PostgreSQL Neon em nuvem',
      infra: 'Vercel Serverless / Dokploy, arquitetura sem recarga de página',
      destaques: ['ZXing WASM 3.1.4 nativo', 'Totalização matemática do TSE', 'Tolerância a fotos de baixa resolução']
    },
    destaqueHome: false,
    screenshotPrincipal: '/brand/ultimate-hero.png',
    metricas: [
      { label: 'Leitura QR Code', valor: '< 0.3s (WASM)' },
      { label: 'Sincronização', valor: '8 Segundos' },
      { label: 'Padrão Oficial', valor: 'TSE Brasil' },
      { label: 'Modo Offline', valor: 'Suportado' }
    ],
    urlExemplo: 'apuracao.prefeitura.lan'
  },
  {
    id: 'crm-publico',
    slug: 'crm-publico',
    nome: 'CRM Público Omnicanal & IA',
    tagline: 'Atendimento integrado via WhatsApp e Webchat com agentes de IA e RAG jurídico',
    categoria: 'cidadao',
    categoriaLabel: 'Serviços ao Cidadão',
    badgeStatus: 'Arquitetura Integrada',
    descricaoCurta: 'Hub central de relacionamento com o cidadão via WhatsApp e Webchat, com triagem inteligente por IA generativa e transbordo qualificado aos servidores.',
    descricaoCompleta: 'Plataforma moderna de atendimento que unifica as mensagens de WhatsApp institucional e chats do portal da prefeitura. Utiliza agentes de inteligência artificial treinados na legislação municipal e na carta de serviços para responder dúvidas frequentes instantaneamente (IPTU, certidões, agendamentos) e transferir demandas complexas com histórico completo ao servidor responsável.',
    problema: 'Cidadãos enfrentam longas esperas em telefones e balcões, enquanto atendentes públicos gastam 80% do seu tempo respondendo repetidamente às mesmas perguntas básicas.',
    beneficios: [
      'Atendimento 24 horas por dia, 7 dias por semana pelo canal preferido do munícipe: o WhatsApp',
      'Respostas fundamentadas em leis municipais oficiais através de RAG (Busca Vetorial Híbrida)',
      'Desafogamento das linhas telefônicas e balcões de atendimento da prefeitura',
      'Transbordo qualificado: o servidor já recebe a conversa triada com nome, CPF e resumo do problema',
      'Painel com relatórios das principais dúvidas e demandas da população'
    ],
    publicoAlvo: [
      'Prefeituras Municipais e Secretarias de Governo',
      'Ouvidorias e Centrais de Atendimento ao Cidadão',
      'Servidores públicos municipais',
      'Munícipes em geral'
    ],
    funcionalidades: [
      {
        titulo: 'Gateway Oficial de WhatsApp (Evolution API)',
        descricao: 'Conexão estável com números institucionais de WhatsApp da prefeitura com envio de texto, áudio, documentos e botões interativos.'
      },
      {
        titulo: 'Hub Central Chatwoot para Servidores',
        descricao: 'Interface moderna onde atendentes de diferentes secretarias assumem chamados, adicionam notas internas e acompanham históricos.'
      },
      {
        titulo: 'Agente de IA Dify com RAG Municipal',
        descricao: 'Cérebro inteligente conectado à base de leis, decretos e notícias do município que formula respostas formais e precisas.'
      },
      {
        titulo: 'Transbordo Inteligente para a Secretaria Correta',
        descricao: 'Roteamento automático: dúvidas de saúde vão para a Saúde; IPTU vai para a Fazenda; entulho vai para Obras.'
      }
    ],
    stack: {
      frontend: 'Widget Webchat flutuante + Painel Chatwoot',
      backend: 'Chatwoot, Evolution API, Dify AI Engine',
      database: 'PostgreSQL com extensão vetorial pgvector para busca semântica',
      infra: 'Docker Compose, Dokploy, Redis para mensageria',
      destaques: ['RAG com leis municipais', 'Transbordo inteligente', 'Atendimento 24/7']
    },
    destaqueHome: false,
    screenshotPrincipal: '/brand/ultimate-hero.png',
    metricas: [
      { label: 'Disponibilidade', valor: '24/7' },
      { label: 'Canais', valor: 'WhatsApp & Web' },
      { label: 'Triagem', valor: 'IA com RAG' },
      { label: 'Transbordo', valor: 'Qualificado' }
    ],
    urlExemplo: 'atendimento.prefeitura.lan'
  },
  {
    id: 'procuradoria-digital',
    slug: 'procuradoria-digital',
    nome: 'Procuradoria Digital',
    tagline: 'Gestão de processos judiciais, controle de prazos e elaboração assistida de peças',
    categoria: 'juridico',
    categoriaLabel: 'Procuradoria & Jurídico',
    badgeStatus: 'Produção / Homologado',
    descricaoCurta: 'Sistema jurídico exclusivo para procuradorias municipais. Gestão de intimações, controle fatal de prazos processuais e integração com IA.',
    descricaoCompleta: 'Plataforma especializada para a Procuradoria Geral do Município. Centraliza processos contenciosos, execuções fiscais, pareceres administrativos e contratos públicos. Possui painel com contagem regressiva de prazos judiciais, distribuição por procurador e assistente de redação jurídica.',
    problema: 'A perda de um prazo processual judicial por uma procuradoria municipal pode causar prejuízos milionários aos cofres públicos e gerar responsabilidade direta do gestor.',
    beneficios: [
      'Zero perda de prazos com alertas automáticos diários aos procuradores responsáveis',
      'Distribuição equitativa de intimações e processos entre a equipe jurídica',
      'Banco de modelos de peças jurídicas e jurisprudência municipal consolidada',
      'Controle integrado de execuções fiscais da dívida ativa municipal',
      'Auditoria completa de pareceres e despachos com registro inalterável'
    ],
    publicoAlvo: [
      'Procuradores Gerais e Adjuntos do Município',
      'Assessores Jurídicos e Estagiários de Direito',
      'Prefeitos e Secretários Municipais',
      'Varas e Tribunais de Justiça'
    ],
    funcionalidades: [
      {
        titulo: 'Painel Crítico de Prazos Processuais',
        descricao: 'Semáforo com ordem de urgência para intimações judiciais (STF, STJ, TJ, TRF e Varas Locais).'
      },
      {
        titulo: 'Distribuição Inteligente de Processos',
        descricao: 'Atribuição automática ou manual de processos por matéria (tributário, trabalhista, administrativo, ambiental).'
      },
      {
        titulo: 'Repositório de Peças e Pareceres',
        descricao: 'Editor rico com controle de versões e histórico de manifestações para subsidiar novas contestações.'
      },
      {
        titulo: 'Segurança e Controle de Acesso Rígido',
        descricao: 'Permissões por perfil (Procurador, Assessor, Administrativo) com registro de IP e logs de consulta.'
      }
    ],
    stack: {
      frontend: 'React 19, Vite 6, TypeScript estrito, Tailwind CSS 4',
      backend: 'Express 4 com Zod, Node.js 24 com SQLite nativo em modo WAL',
      database: 'SQLite persistente com migrations versionadas',
      infra: 'Docker Compose, Vitest para testes de integração',
      destaques: ['Controle fatal de prazos', 'React 19 + Node 24', 'Zero dependências desnecessárias']
    },
    destaqueHome: false,
    screenshotPrincipal: '/brand/ultimate-hero.png',
    metricas: [
      { label: 'Perda de Prazos', valor: 'Zero' },
      { label: 'Petições', valor: 'Modelos Integrados' },
      { label: 'Segurança', valor: 'Controle por Papel' },
      { label: 'Stack', valor: 'React 19 + Node 24' }
    ],
    urlExemplo: 'procuradoria.prefeitura.lan'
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
