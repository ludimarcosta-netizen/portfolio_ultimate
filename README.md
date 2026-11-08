# Portal Institucional e Vitrine de Soluções — Ultimate Soluções e Tecnologia Ltda.

Site institucional moderno, profissional, responsivo e de alta performance desenvolvido para a **Ultimate Soluções e Tecnologia Ltda.**, funcionando como vitrine comercial e técnica dos sistemas, plataformas e soluções governamentais desenvolvidos pela empresa.

Projetado com linguagem visual premium inspirada na arquitetura e sofisticação do **OpenBot** (`openbot.run`): tema escuro predominante (Obsidian & Glassmorphism), tipografia técnica refinada, molduras realistas de navegador para demonstração das interfaces, seções individuais de alto impacto na página inicial e catálogo filtrável completo com páginas exclusivas para cada solução.

---

## 🏛️ Sistemas Integrados no Portfólio

| # | Sistema | Categoria | Destaques Técnicos | Status |
|---|---|---|---|---|
| **01** | **TRAMITA** | Gestão Pública | Fastify 5, Prisma 7, PostgreSQL 16, Next.js 16, 101 serviços mapeados, assinatura eletrônica em lote com QR Code | Produção ativa |
| **02** | **SITE INSTITUCIONAL** | Transparência & Atos | Next.js 16.4, React 19.3, PostgreSQL 18, e-SIC/Ouvidoria com fila SMTP, conformidade por IA local | Produção no Dokploy |
| **03** | **PROGRESSÃO FUNCIONAL** | Gestão Pública (RH) | Python 3.12, Django 5, PostgreSQL 16, semáforo de 120 dias, cálculo de limites da LRF, certidões com SHA-256 | Produção ativa |
| **04** | **DIÁRIO OFICIAL (DOE)** | Transparência & Atos | Node.js, Express, Next.js, certificação ICP-Brasil, leitor digital responsivo, busca de atos e leis | Produção ativa |
| **05** | **RANKING DE XADREZ** | Esporte & Cultura | Next.js 15+, React 19, SQLite WAL, algoritmo suíço holandês determinístico, biometria facial com modelos ONNX | Modernizado e testado |
| **06** | **MEMÓRIAS DE CHAPADÃO** | Esporte & Cultura | React, Vite, Tailwind, tipografia Source Serif 4, acervo histórico restaurado, testes E2E com Playwright | Auditado / Concluído |
| **07** | **PAINEL DE OBRAS** | Transparência & Atos | Python 3.12, Flask, PostgreSQL, integração direta ao ERP Centi (empenhos/contratos), medições físicas | Produção / Integrado |
| **08** | **FILA DE CRECHE** | Educação Infantil | React, Vite, Node.js, Express, PostgreSQL, pontuação automática socioeconômica, anonimização LGPD estrita | Produção / LGPD OK |
| **09** | **GERENCIAMENTO TURMAS** | Esporte & Cultura | Vite, TypeScript, Tailwind, diário de classe eletrônico mobile, 215 turmas ativas, chamada com geolocalização | Mapeado e estruturado |
| **10** | **AGENDAMENTO CIN** | Serviços ao Cidadão | React 19, TypeScript, Vite, Design System IBM Carbon, emissão de RG/CIN, algoritmo anti-no-show | Interface concluída |
| **11** | **APURAÇÃO ELEIÇÕES** | Processos Eleitorais | Node.js 22, Express, PGlite/Neon, leitor ZXing WebAssembly (<0.3s), auditoria por QR Code de BU oficial do TSE | Produção / Testado |
| **+** | **CRM PÚBLICO COM IA** | Serviços ao Cidadão | Chatwoot, Evolution API, WhatsApp institucional, Dify AI Engine com RAG em legislação municipal | Arquitetura integrada |
| **+** | **PROCURADORIA DIGITAL** | Procuradoria & Jurídico | React 19, Vite 6, Node 24 SQLite WAL, gestão de intimações e prazos fatais da advocacia pública | Produção / Homologado |

---

## 🚀 Tecnologias Utilizadas

- **Framework:** [Next.js 16 (App Router)](https://nextjs.org/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Ícones:** [Lucide React](https://lucide.dev/)
- **Assets Visuais:** Logotipos oficiais da Ultimate em alta definição e capturas de tela reais dos sistemas existentes em `D:\DEV`.
- **SEO & Metadados:** Metadata API dinâmica, Open Graph cards, `sitemap.ts` e `robots.ts` nativos.

---

## 🛠️ Execução e Desenvolvimento Local

### Pré-requisitos
- Node.js 20+ (recomendado Node.js 22 ou 24)
- npm 10+

### Instalação
```powershell
Set-Location "D:\DEV\ultimate-portfolio"
npm install
```

### Modo de Desenvolvimento
```powershell
npm run dev
```
Acesse `http://localhost:3000` no seu navegador.

### Compilação de Produção
```powershell
npm run build
npm run start
```

---

## 📁 Estrutura de Diretórios

```text
D:\DEV\ultimate-portfolio/
├── public/
│   ├── brand/               # Logotipos e marcas oficiais da Ultimate e dos sistemas
│   └── screenshots/         # Capturas reais de tela das interfaces e leitores
├── src/
│   ├── app/
│   │   ├── globals.css      # Design tokens do OpenBot (Obsidian, Hairlines, Grids, Glows)
│   │   ├── layout.tsx       # Root layout com fontes Geist e SEO institucional
│   │   ├── page.tsx         # Página inicial com Hero e seções próprias dos produtos
│   │   ├── robots.ts        # Configuração para motores de busca
│   │   ├── sitemap.ts       # Mapa do site com todas as URLs dinâmicas
│   │   ├── contato/         # Página comercial dedicada para solicitação de propostas
│   │   ├── sobre/           # Página institucional sobre a história e filosofia da Ultimate
│   │   └── solucoes/
│   │       ├── page.tsx     # Catálogo geral com filtros interativos por categoria e busca
│   │       └── [slug]/      # Páginas individuais exclusivas para cada solução
│   ├── components/
│   │   ├── Navbar.tsx                   # Cabeçalho translúcido com navegação
│   │   ├── Footer.tsx                   # Rodapé corporativo completo com mapa de links
│   │   ├── HeroSection.tsx              # Hero marcante com mockup interativo de sistemas
│   │   ├── TramitaFeatureSection.tsx    # Seção dedicada e exclusiva do Tramita
│   │   ├── ProgressaoFeatureSection.tsx # Seção dedicada da Progressão Funcional
│   │   ├── DiarioOficialFeatureSection.tsx # Seção dedicada do Diário Oficial
│   │   ├── SolutionsCatalogSection.tsx  # Vitrine de produtos com filtros em tempo real
│   │   ├── CompanyDifferentiatorsSection.tsx # Pilares de engenharia e diferenciais
│   │   └── ContactSection.tsx           # Formulário de contato comercial validado
│   └── data/
│       └── solucoes.ts      # Base centralizada e tipada de dados das soluções
├── package.json
└── tsconfig.json
```

---

## 🔒 Segurança e Soberania

- O portal é **completamente desacoplado** dos bancos de dados internos dos sistemas analisados.
- Nenhuma chave de API, segredo, arquivo `.env`, credencial ou dado pessoal (LGPD) foi exposto ou incorporado.
- Imagens reais foram selecionadas preservando informações sensíveis e valorizando o trabalho de engenharia de software da Ultimate.
