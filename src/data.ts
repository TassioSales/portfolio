export type Lang = "pt" | "en";

export type ShowcaseItem = {
  id: string;
  badge: { pt: string; en: string };
  title: string;
  subtitle: { pt: string; en: string };
  description: { pt: string; en: string };
  urlLabel: string;
  liveUrl?: string;
  codeUrl?: string;
  liveHealthUrl?: string;
  metric: { value: string; label: { pt: string; en: string } };
  stack: string[];
  codePreview: string;
};

export type CatalogCategory = "all" | "products" | "data-ai" | "systems" | "opensource";

export type CatalogItem = {
  id: string;
  category: Exclude<CatalogCategory, "all" | "systems">;
  title: string;
  tag: { pt: string; en: string };
  summary: { pt: string; en: string };
  metric?: string;
  stack: string[];
  liveUrl?: string;
  codeUrl?: string;
  status?: "live" | "oss" | "paid";
};

export const links = {
  email: "tassiolucian.ljs@gmail.com",
  whatsapp: "https://wa.me/5561982970840?text=Ol%C3%A1%20T%C3%A1ssio!%20Vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar.",
  linkedin: "https://www.linkedin.com/in/tassio-sales-141826386/",
  github: "https://github.com/TassioSales",
  x: "https://x.com/tassiosalesdev",
  resume: "https://drive.google.com/file/d/1JOJjjO7Ljk6V0f5MXuPBSX4qeMnIipHB/view?usp=sharing",
  apify: "https://apify.com/interconnected_ability",
  rapidapi: "https://rapidapi.com/TassioSales-L3Mb6RmjY/api/brazil-data-hub",
  agensi: "https://www.agensi.io/creators/tassio-lucian",
  gumroad: "https://tassiosalesdev.gumroad.com",
  upwork: "https://www.upwork.com/freelancers/~0179cdc82689f205c7",
};

export const featuredShowcase: ShowcaseItem[] = [
  {
    id: "brazil-data-hub",
    badge: { pt: "API em Produção · RapidAPI Hub", en: "Live Production API · RapidAPI Hub" },
    title: "Brazil Data Hub API",
    subtitle: {
      pt: "Gateway unificado de dados públicos brasileiros (CNPJ/QSA, BCB, IBGE, FIPE & PNCP)",
      en: "Unified Brazilian public data gateway (CNPJ/QSA, Central Bank, IBGE, FIPE & PNCP)",
    },
    description: {
      pt: "Microsserviço FastAPI em produção na Vercel e monetizado no RapidAPI Hub. Unifica 11 endpoints oficiais — Receita Federal (CNPJ + sócios), Banco Central (SELIC, IPCA, PTAX), Tabela FIPE, IBGE (5.570 municípios) e licitações do PNCP — com cache TTL e autenticação por proxy secret.",
      en: "Production FastAPI microservice hosted on Vercel and monetized on RapidAPI Hub. Unifies 11 official endpoints — Receita Federal CNPJ/QSA, Central Bank (SELIC, IPCA, PTAX), FIPE, IBGE (5,570 cities) & PNCP tenders — with TTL caching and proxy secret auth.",
    },
    urlLabel: "brazil-data-hub-api.vercel.app/docs",
    liveUrl: "https://rapidapi.com/TassioSales-L3Mb6RmjY/api/brazil-data-hub",
    codeUrl: "https://github.com/TassioSales/brazil-data-hub-api",
    liveHealthUrl: "https://brazil-data-hub-api.vercel.app/health",
    metric: {
      value: "11",
      label: { pt: "endpoints oficiais ao vivo · 4 planos no RapidAPI", en: "live official endpoints · 4 RapidAPI tiers" },
    },
    stack: ["Python", "FastAPI", "Vercel", "RapidAPI", "OpenAPI 3.0", "Pytest"],
    codePreview: `GET /v1/bcb/indicators HTTP/1.1
Host: brazil-data-hub.p.rapidapi.com

{
  "status": "ok",
  "selic_meta": 14.75,
  "ipca_12m": 5.06,
  "usd_ptax_sell": 5.71,
  "source": "Banco Central do Brasil (SGS)"
}`,
  },
  {
    id: "apify-suite",
    badge: { pt: "9 Actors Públicos · Apify Store", en: "9 Public Actors · Apify Store" },
    title: "Apify Store Automation Suite",
    subtitle: {
      pt: "Ecossistema de 9 extratores e APIs monetizadas para Dados BR, Web3 & Tech",
      en: "Ecosystem of 9 monetized cloud scrapers & APIs for Brazil Data, Web3 & Tech",
    },
    description: {
      pt: "Nove Actors públicos e monetizados rodando em nuvem na Apify Store: licitações do PNCP, CNPJ/FIPE/Bancos, Macro BCB, IBGE/Feriados, Telemetria Solana, DeFi Yields (DeFiLlama), Crypto TVL/Fear & Greed, Tech & AI Trends (HN + Dev.to) e Remote Tech Jobs.",
      en: "Nine public monetized cloud Actors live on Apify Store: PNCP public tenders, Brazil CNPJ/FIPE/Banks, BCB Macro, IBGE/Holidays, Solana Telemetry, DeFi Yields (DeFiLlama), Crypto TVL/Sentiment, Tech & AI Trends, and Remote Tech Jobs.",
    },
    urlLabel: "apify.com/interconnected_ability",
    liveUrl: "https://apify.com/interconnected_ability",
    codeUrl: "https://github.com/TassioSales",
    metric: {
      value: "9 / 9",
      label: { pt: "Actors públicos e monetizados em nuvem", en: "public monetized cloud Actors live" },
    },
    stack: ["Python", "Apify SDK", "AsyncIO", "Docker", "REST APIs", "JSON Schema"],
    codePreview: `$ apify call interconnected_ability/apify-pncp-actor
✓ Connected to PNCP Gov API
✓ Filtered 124 open tenders (TI / Dados / Cloud)
✓ Exported structured dataset -> dataset.json (200 OK)`,
  },
  {
    id: "radar-pncp",
    badge: { pt: "GovTech & Inteligência de Dados", en: "GovTech & Data Intelligence" },
    title: "Radar PNCP",
    subtitle: {
      pt: "Monitoramento em tempo real de licitações públicas (> R$ 2,1 bi) com alertas",
      en: "Real-time Brazilian public tender intelligence (> R$ 2.1B monitored) with alerts",
    },
    description: {
      pt: "Plataforma multi-setor que ingere editais e dispensas do Portal Nacional de Contratações Públicas (PNCP), classifica oportunidades por palavras-chave e dispara alertas instantâneos no Telegram com valor estimado, órgão e prazo.",
      en: "Multi-sector intelligence platform ingesting tenders from Brazil's National Public Procurement Portal (PNCP), classifying opportunities by keyword and dispatching instant Telegram alerts with budget, agency, and deadline.",
    },
    urlLabel: "github.com/TassioSales/radar-pncp",
    codeUrl: "https://github.com/TassioSales/radar-pncp",
    liveUrl: "https://apify.com/interconnected_ability/apify-pncp-actor",
    metric: {
      value: "R$ 2,1 bi+",
      label: { pt: "em editais e dispensas monitorados automaticamente", en: "in public tenders monitored automatically" },
    },
    stack: ["Python", "FastAPI", "SQLite", "Tailwind", "Telegram Bot"],
    codePreview: `[RADAR PNCP] Nova Oportunidade Detectada
Órgão: Ministério da Gestão e Inovação (DF)
Objeto: Plataforma de BI & Data Warehouse
Valor Estimado: R$ 1.840.000,00
Status: Aberta · Alerta enviado via Telegram`,
  },
  {
    id: "mcp-sentinel",
    badge: { pt: "Segurança para Agentes de IA", en: "AI Agent Security" },
    title: "MCP Sentinel",
    subtitle: {
      pt: "Zero-Trust Security Gateway & Observability Proxy para servidores MCP",
      en: "Zero-Trust Security Gateway & Observability Proxy for MCP AI Servers",
    },
    description: {
      pt: "Proxy de segurança entre LLMs e ferramentas MCP. Intercepta chamadas de tools, bloqueia command injection / path traversal, sanitiza automaticamente PII e credenciais (CPF, tokens, chaves AWS) antes de chegar ao modelo e gera trilha de auditoria.",
      en: "Security proxy sitting between LLMs and MCP tool servers. Intercepts tool invocations, blocks command injection & path traversal, redacts PII/secrets (keys, tokens, CPF) before hitting the model, and emits full audit trails.",
    },
    urlLabel: "github.com/TassioSales/mcp-sentinel",
    codeUrl: "https://github.com/TassioSales/mcp-sentinel",
    metric: {
      value: "Zero-Trust",
      label: { pt: "bloqueio de injection + sanitização automática de PII", en: "injection blocking + automatic PII redaction" },
    },
    stack: ["Python", "FastAPI", "MCP", "Pydantic", "Pytest", "Security"],
    codePreview: `[MCP-SENTINEL] tool_call: run_sql_query
✓ Policy check: READ_ONLY_ALLOWED
✓ PII Redactor: masked 2 CPF & 1 Bearer token
✗ Blocked pattern: "; DROP TABLE" -> 403 PolicyViolation`,
  },
  {
    id: "agensi-skills",
    badge: { pt: "AI Agent Marketplace · Agensi.io", en: "AI Agent Marketplace · Agensi.io" },
    title: "7 AI Agent Skills (Agensi.io)",
    subtitle: {
      pt: "Skills pagas e prontas para agentes autônomos em produção",
      en: "Paid production-ready skills for autonomous AI agents",
    },
    description: {
      pt: "Catálogo de 7 skills especializadas publicadas na Agensi.io cobrindo Tech & AI Trends Radar, Remote Tech Jobs Hunter, Brazil PNCP Tenders Sniper, Solana TPS Monitor, Domain/DNS/SSL Auditor, Crypto/DeFi Intel e Brazil Data Hub Intelligence.",
      en: "Catalog of 7 specialized AI agent skills published on Agensi.io covering Tech & AI Trends Radar, Remote Tech Jobs Hunter, Brazil PNCP Tenders Sniper, Solana TPS Monitor, Domain/DNS/SSL Auditor, Crypto/DeFi Intel, and Brazil Data Hub.",
    },
    urlLabel: "agensi.io/creators/tassio-lucian",
    liveUrl: "https://www.agensi.io/creators/tassio-lucian",
    metric: {
      value: "7 Skills",
      label: { pt: "publicadas para agentes autônomos · payout USDC", en: "published for autonomous agents · USDC payouts" },
    },
    stack: ["AI Agents", "SKILL.md", "Python", "REST APIs", "Solana", "DeFi"],
    codePreview: `creator: tassio-lucian (Agensi.io)
skills_published: 7 (Paid Tier)
live_now:
  - Tech & AI Trends Radar ($1.00)
  - Remote Tech Jobs Hunter ($1.99)
  - Brazil PNCP Public Tenders Sniper ($2.49)
  - Solana TPS & RPC Monitor ($1.99)`,
  },
  {
    id: "gumroad-toolkits",
    badge: { pt: "Produtos Digitais · Gumroad", en: "Digital Products · Gumroad" },
    title: "FastAPI Pro Developer Toolkits",
    subtitle: {
      pt: "3 kits completos em Python/FastAPI prontos para deploy comercial",
      en: "3 production Python/FastAPI kits ready for commercial deployment",
    },
    description: {
      pt: "Três toolkits pagos publicados no Gumroad com código-fonte completo, OpenAPI 3.0, testes Pytest e deploy em 1 clique na Vercel + RapidAPI: Brazil Data & PNCP ($9), Crypto & DeFi FastAPI Pro ($9) e Domain, DNS & SSL Security Audit ($7).",
      en: "Three paid developer toolkits live on Gumroad with full source code, OpenAPI 3.0 specs, Pytest suites, and 1-click Vercel + RapidAPI deployment: Brazil Data & PNCP ($9), Crypto & DeFi Pro ($9), and Domain/DNS/SSL Audit ($7).",
    },
    urlLabel: "tassiosalesdev.gumroad.com",
    liveUrl: "https://tassiosalesdev.gumroad.com",
    metric: {
      value: "3 Kits",
      label: { pt: "no ar no Gumroad com código-fonte e testes", en: "live on Gumroad with full source & tests" },
    },
    stack: ["Python", "FastAPI", "Pytest", "OpenAPI", "Gumroad", "CLI"],
    codePreview: `Store: tassiosalesdev.gumroad.com
[1] Brazil Data & PNCP FastAPI Pro Toolkit   ($9) -> LIVE
[2] Crypto & DeFi FastAPI Pro Toolkit        ($9) -> LIVE
[3] Domain, DNS & SSL Security Audit Toolkit ($7) -> LIVE`,
  },
];

export const catalogItems: CatalogItem[] = [
  // PRODUCTS & APIS
  {
    id: "cat-brazil-api",
    category: "products",
    status: "live",
    title: "Brazil Data Hub API",
    tag: { pt: "API ao vivo · RapidAPI", en: "Live API · RapidAPI" },
    summary: {
      pt: "11 endpoints oficiais do Brasil (CNPJ/QSA, BCB SELIC/PTAX, FIPE, IBGE, Feriados e PNCP) com cache e auth.",
      en: "11 official Brazilian public data endpoints (CNPJ/QSA, BCB SELIC/PTAX, FIPE, IBGE, PNCP) with caching & auth.",
    },
    metric: "11 endpoints · HTTP 200",
    stack: ["FastAPI", "Python", "Vercel", "RapidAPI"],
    liveUrl: "https://rapidapi.com/TassioSales-L3Mb6RmjY/api/brazil-data-hub",
    codeUrl: "https://github.com/TassioSales/brazil-data-hub-api",
  },
  {
    id: "cat-crypto-api",
    category: "products",
    status: "live",
    title: "Crypto & DeFi Hub API",
    tag: { pt: "Microsserviço FastAPI", en: "FastAPI Microservice" },
    summary: {
      pt: "7 endpoints em tempo real: Fear & Greed, Global Market, DeFiLlama Chains TVL, Stablecoin Yields APY e Solana TPS.",
      en: "7 real-time endpoints: Fear & Greed, Global Market, DeFiLlama Chains TVL, Stablecoin Yields APY & Solana TPS.",
    },
    metric: "7 rotas · OpenAPI 3.0",
    stack: ["FastAPI", "DeFiLlama", "Solana RPC", "Pytest"],
    codeUrl: "https://github.com/TassioSales/crypto-defi-hub-api",
    liveUrl: "https://tassiosalesdev.gumroad.com/l/fdscjf",
  },
  {
    id: "cat-jobs-api",
    category: "products",
    status: "live",
    title: "Tech Jobs & Trends API",
    tag: { pt: "Microsserviço FastAPI", en: "FastAPI Microservice" },
    summary: {
      pt: "Agrega e deduplica vagas remotas (Remotive + Arbeitnow), Hacker News Top Stories, Dev.to e GitHub Trending.",
      en: "Aggregates & deduplicates remote tech jobs (Remotive + Arbeitnow), Hacker News, Dev.to & GitHub Trending.",
    },
    metric: "7 rotas · Deduplicado",
    stack: ["FastAPI", "Python", "httpx", "Pytest"],
    codeUrl: "https://github.com/TassioSales/tech-jobs-trends-api",
  },
  {
    id: "cat-dns-api",
    category: "products",
    status: "live",
    title: "Domain, DNS & SSL Intel API",
    tag: { pt: "Segurança & OSINT API", en: "Security & OSINT API" },
    summary: {
      pt: "Auditoria completa de domínios: Cloudflare DoH (SPF/DMARC), RDAP WHOIS, validade TLS/SSL e nota HTTP Security (A+ a F).",
      en: "Full domain audit: Cloudflare DoH (SPF/DMARC), RDAP WHOIS, live TLS/SSL expiry & HTTP Security Grade (A+ to F).",
    },
    metric: "Grade A+..F · TLS Live",
    stack: ["FastAPI", "Cloudflare DoH", "RDAP", "TLS/SSL"],
    codeUrl: "https://github.com/TassioSales/domain-dns-intel-api",
    liveUrl: "https://tassiosalesdev.gumroad.com/l/tlxyvk",
  },
  {
    id: "cat-apify-9",
    category: "products",
    status: "live",
    title: "Apify Store — 9 Actors Públicos",
    tag: { pt: "Cloud Scrapers", en: "Cloud Scrapers" },
    summary: {
      pt: "PNCP, CNPJ/FIPE, BCB Macro, IBGE/Feriados, Solana Telemetry, DeFi Yields, Crypto TVL, Tech Trends e Remote Jobs.",
      en: "PNCP, CNPJ/FIPE, BCB Macro, IBGE/Holidays, Solana Telemetry, DeFi Yields, Crypto TVL, Tech Trends & Remote Jobs.",
    },
    metric: "9 Actors no ar",
    stack: ["Python", "Apify", "Docker", "AsyncIO"],
    liveUrl: "https://apify.com/interconnected_ability",
  },
  {
    id: "cat-agensi-7",
    category: "products",
    status: "paid",
    title: "Agensi.io — 7 AI Agent Skills",
    tag: { pt: "AI Agent Skills", en: "AI Agent Skills" },
    summary: {
      pt: "Pacotes pagos de automação para agentes de IA com integração de APIs brasileiras, cripto, segurança e vagas.",
      en: "Paid automation skill packages for AI agents integrating Brazilian gov APIs, crypto telemetry, security & jobs.",
    },
    metric: "7 Skills · Payout USDC",
    stack: ["AI Agents", "Python", "REST", "SKILL.md"],
    liveUrl: "https://www.agensi.io/creators/tassio-lucian",
  },
  {
    id: "cat-gumroad-3",
    category: "products",
    status: "paid",
    title: "Gumroad — 3 FastAPI Pro Toolkits",
    tag: { pt: "Produtos Digitais", en: "Digital Products" },
    summary: {
      pt: "Kits prontos para desenvolvedores (Brazil Data & PNCP $9, Crypto & DeFi $9, Domain/DNS/SSL Audit $7).",
      en: "Production-ready developer kits (Brazil Data & PNCP $9, Crypto & DeFi $9, Domain/DNS/SSL Audit $7).",
    },
    metric: "3 Kits pagos no ar",
    stack: ["FastAPI", "Python", "OpenAPI", "Gumroad"],
    liveUrl: "https://tassiosalesdev.gumroad.com",
  },

  // DATA, BI & AI APPS
  {
    id: "cat-gastos",
    category: "data-ai",
    title: "Gastos Públicos Analytics",
    tag: { pt: "Data Warehouse & Estatística", en: "Data Warehouse & Stats" },
    summary: {
      pt: "Pipeline analítico ponta a ponta com Star Schema em DuckDB e detecção estatística de anomalias (Lei de Benford / IQR) em despesas parlamentares.",
      en: "End-to-end analytics pipeline with DuckDB Star Schema DW and statistical anomaly detection (Benford's Law / IQR) on public spending.",
    },
    metric: "Star Schema · Benford/IQR",
    stack: ["Python", "DuckDB", "Pandas", "FastAPI"],
    codeUrl: "https://github.com/TassioSales/gastos-publicos-analytics",
  },
  {
    id: "cat-conciliador",
    category: "data-ai",
    title: "Conciliador Bancário Inteligente",
    tag: { pt: "FinTech & Automação", en: "FinTech & Automation" },
    summary: {
      pt: "Cruza extratos bancários com contas a receber em 7 estratégias em cascata. Tudo sem evidência forte vai para fila de revisão humana.",
      en: "Reconciles bank statements against accounts receivable in a 7-stage cascade. Anything without strong evidence goes to human review.",
    },
    metric: "99% precisão · 80 testes",
    stack: ["Python", "Polars", "Streamlit", "SQLite"],
    codeUrl: "https://github.com/TassioSales/MeuPortfolio/tree/main/conciliador_bancario",
  },
  {
    id: "cat-crm",
    category: "data-ai",
    title: "CRM Conversacional com Agentes IA",
    tag: { pt: "Fullstack AI & Kanban", en: "Fullstack AI & Kanban" },
    summary: {
      pt: "Atendimento no WhatsApp com agentes de IA, qualificação automática de leads, CRM em Kanban e dashboards gerenciais com CI em Postgres real.",
      en: "WhatsApp customer service powered by AI agents, automated lead qualification, Kanban CRM & analytics dashboards with real Postgres CI.",
    },
    metric: "FastAPI + Next.js + Redis",
    stack: ["FastAPI", "Next.js 14", "PostgreSQL", "Redis", "Docker"],
    codeUrl: "https://github.com/TassioSales/MeuPortfolio/tree/main/crm_conversacional",
  },
  {
    id: "cat-combustiveis",
    category: "data-ai",
    title: "Análise de Combustíveis (ANP Data Lake)",
    tag: { pt: "Data Lake & Previsão", en: "Data Lake & Forecasting" },
    summary: {
      pt: "Ingere séries históricas da ANP com Polars, armazena em Parquet/DuckDB e serve dashboard interativo com previsão de preços.",
      en: "Ingests ANP fuel price datasets with Polars, stores in Parquet/DuckDB, and serves an interactive price-forecasting dashboard.",
    },
    metric: "Polars · DuckDB · Go",
    stack: ["Python", "Polars", "DuckDB", "Go", "Next.js"],
    codeUrl: "https://github.com/TassioSales/MeuPortfolio/tree/main/analise_de_combustiveis",
  },
  {
    id: "cat-pricetrack",
    category: "data-ai",
    status: "live",
    title: "PriceTrack AI",
    tag: { pt: "App no Ar · Streamlit", en: "Live App · Streamlit" },
    summary: {
      pt: "Monitor de preços em e-commerce com alertas proativos e análise de tendência de mercado por IA generativa.",
      en: "E-commerce price monitor with proactive alerts and generative AI market analysis.",
    },
    metric: "Ao vivo na web",
    stack: ["Python", "Streamlit", "Gemini", "SQLAlchemy"],
    liveUrl: "https://pricetrack-ai.streamlit.app",
    codeUrl: "https://github.com/TassioSales/MeuPortfolio/tree/main/pricetrack-ai",
  },
  {
    id: "cat-rifas",
    category: "data-ai",
    status: "live",
    title: "Plataforma de Rifas Pro",
    tag: { pt: "App no Ar · Analytics", en: "Live App · Analytics" },
    summary: {
      pt: "Gestão completa de campanhas e sorteios, com métricas em tempo real e exportação automática de relatórios em PDF.",
      en: "End-to-end campaign and raffle management with live analytics and automated PDF report generation.",
    },
    metric: "Ao vivo · Docker",
    stack: ["Python", "Streamlit", "SQLite", "Docker"],
    liveUrl: "https://plataforma-rifas-pro.streamlit.app",
    codeUrl: "https://github.com/TassioSales/MeuPortfolio/tree/main/plataforma_rifas",
  },
  {
    id: "cat-roteiros",
    category: "data-ai",
    status: "live",
    title: "Gerador de Roteiros Multi-LLM",
    tag: { pt: "App no Ar · IA Generativa", en: "Live App · GenAI" },
    summary: {
      pt: "Geração de roteiros personalizados com failover automático entre dois provedores de IA (Mistral + Gemini).",
      en: "Personalized travel itinerary generator with automatic failover between two LLM providers (Mistral + Gemini).",
    },
    metric: "Dual-LLM Failover",
    stack: ["Python", "Streamlit", "Mistral", "Gemini"],
    liveUrl: "https://jiqucdwsimgpjhzzhmn3f2.streamlit.app/",
    codeUrl: "https://github.com/TassioSales/MeuPortfolio/tree/main/gerador_roteiros",
  },
  {
    id: "cat-edge-audit",
    category: "data-ai",
    title: "edge-audit (Fuzzer TypeScript)",
    tag: { pt: "Engenharia & Testes", en: "Engineering & QA" },
    summary: {
      pt: "Lê assinaturas TypeScript via AST (ts-morph), gera entradas hostis automaticamente e encontrou 18 falhas reais em 63 funções do cal.com.",
      en: "Parses TypeScript signatures via AST (ts-morph), auto-generates hostile edge inputs, and uncovered 18 real bugs in 63 cal.com functions.",
    },
    metric: "18 bugs reais · 49 testes",
    stack: ["TypeScript", "ts-morph", "Vitest", "AST"],
    codeUrl: "https://github.com/TassioSales/MeuPortfolio/tree/main/edge_audit",
  },

  // OPEN SOURCE GLOBAL
  {
    id: "oss-pd",
    category: "opensource",
    status: "oss",
    title: "ProjectDiscovery (Nuclei, Katana, Subfinder, Dnsx)",
    tag: { pt: "Segurança Ofensiva · 35+ PRs", en: "Security · 35+ PRs" },
    summary: {
      pt: "Contribuições no core em Go (concorrência RDAP, eliminação de data races, DNS NXDOMAIN) + template oficial para CVE-2026-22777 (CVSS 9.8 Critical).",
      en: "Core Go contributions (RDAP concurrency, data race elimination, DNS NXDOMAIN) + official template for CVE-2026-22777 (CVSS 9.8 Critical).",
    },
    metric: "35+ PRs · CVE CVSS 9.8",
    stack: ["Go", "Security", "Nuclei", "Concurrency"],
    codeUrl: "https://github.com/projectdiscovery",
  },
  {
    id: "oss-cap",
    category: "opensource",
    status: "oss",
    title: "CapSoftware / Cap",
    tag: { pt: "Desktop Engine · Rust", en: "Desktop Engine · Rust" },
    summary: {
      pt: "Engine desktop de gravação de tela em Rust (GPUI): suporte Win32 click-through, resolução multi-display e correção de export (#4274).",
      en: "Rust (GPUI) desktop screen recorder engine: Win32 click-through support, multi-display resolution & export fixes (#4274).",
    },
    metric: "Rust · GPUI · Win32",
    stack: ["Rust", "GPUI", "Win32", "Desktop"],
    codeUrl: "https://github.com/CapSoftware/Cap",
  },
  {
    id: "oss-omi",
    category: "opensource",
    status: "oss",
    title: "BasedHardware / Omi",
    tag: { pt: "AI Wearable · Python", en: "AI Wearable · Python" },
    summary: {
      pt: "Recalibração de shards de regressão no CI (#25735), testes assíncronos de privacidade de logs e portabilidade NixOS.",
      en: "CI regression shard budget recalibration (#25735), async log privacy tests, and NixOS portability.",
    },
    metric: "AsyncIO · CI Shards",
    stack: ["Python", "AsyncIO", "Pytest", "GitHub Actions"],
    codeUrl: "https://github.com/BasedHardware/omi",
  },
  {
    id: "oss-calcom",
    category: "opensource",
    status: "oss",
    title: "cal.com (48k+ ★ Monorepo)",
    tag: { pt: "Enterprise SaaS · 16 PRs", en: "Enterprise SaaS · 16 PRs" },
    summary: {
      pt: "16 pull requests (2.030 linhas e 153 casos de teste): mitigação de timing attack em HMAC, bugs de identidade e otimização de buscas quadráticas.",
      en: "16 pull requests (2,030 lines & 153 test cases): HMAC timing-attack mitigation, attendee identity fixes & quadratic query optimization.",
    },
    metric: "16 PRs · 153 testes",
    stack: ["TypeScript", "Security", "Monorepo", "Vitest"],
    codeUrl: "https://github.com/TassioSales/MeuPortfolio/tree/main/contribuicoes_open_source",
  },
  {
    id: "oss-expensify",
    category: "opensource",
    status: "oss",
    title: "Expensify / App",
    tag: { pt: "Enterprise FinTech", en: "Enterprise FinTech" },
    summary: {
      pt: "Correções de alta concorrência em TypeScript / React Native, otimização de render e tie-breakers determinísticos.",
      en: "High-concurrency TypeScript / React Native fixes, render optimization, and deterministic tie-breakers.",
    },
    metric: "React Native · Jest",
    stack: ["TypeScript", "React Native", "Jest"],
    codeUrl: "https://github.com/Expensify/App",
  },
  {
    id: "oss-abby",
    category: "opensource",
    status: "oss",
    title: "tryabby / abby (@tryabby/vue)",
    tag: { pt: "Frontend SDK", en: "Frontend SDK" },
    summary: {
      pt: "Implementação do SDK oficial @tryabby/vue para feature flags e experimentação com composables reativos e 100% de cobertura.",
      en: "Implemented official @tryabby/vue SDK for feature flags & experimentation with reactive composables and 100% test coverage.",
    },
    metric: "100% cobertura",
    stack: ["Vue 3", "TypeScript", "Vitest"],
    codeUrl: "https://github.com/tryabby/abby",
  },
];

export const experienceList = [
  {
    company: "Bio Mundo (ASM Master Franqueadora)",
    role: { pt: "Analista de TI · Dados, ERP & Automação", en: "IT Analyst · Data, ERP & Automation" },
    period: { pt: "Nov/2025 – Out/2026", en: "Nov 2025 – Oct 2026" },
    location: "Brasília, DF",
    highlights: {
      pt: [
        "Integração contínua ERP ↔ E-commerce e manutenção do Data Warehouse corporativo das franquias.",
        "Automação de processos operacionais em Python e SQL + dashboards de BI para diretoria.",
        "Gestão de VPN corporativa e monitoramento de servidores locais e em nuvem.",
      ],
      en: [
        "Continuous ERP ↔ E-commerce integration and maintenance of the franchise corporate Data Warehouse.",
        "Operational process automation with Python & SQL plus executive BI dashboards.",
        "Corporate VPN management and on-premise/cloud server monitoring.",
      ],
    },
  },
  {
    company: "BRQ Digital Solutions",
    role: { pt: "Analista de BI Pleno · Cientista de Dados · Python", en: "Mid-Level BI Analyst · Data Scientist · Python" },
    period: { pt: "Nov/2023 – Jun/2024", en: "Nov 2023 – Jun 2024" },
    location: "São Paulo, SP (Remoto)",
    highlights: {
      pt: [
        "Automações em Python integrando múltiplas fontes, reduzindo em 20% o tempo de processamento.",
        "Análises preditivas com SAS ID e otimização de consultas SQL (-25% no tempo de geração de relatórios).",
      ],
      en: [
        "Built Python multi-source data automations reducing processing time by 20%.",
        "Delivered predictive modeling with SAS ID and SQL automation (-25% critical reporting time).",
      ],
    },
  },
  {
    company: "K2 Partners",
    role: { pt: "Analista de Desenvolvimento · Cientista de Dados", en: "Systems Developer · Data Scientist" },
    period: { pt: "Jan/2023 – Set/2023", en: "Jan 2023 – Sep 2023" },
    location: "São Paulo, SP (Remoto)",
    highlights: {
      pt: [
        "Modelagem de pipelines de dados em Python e SQL com foco em consistência analítica.",
        "Sistemas de decisão em tempo real com SAS RTDM e automações que elevaram a produtividade em +25%.",
      ],
      en: [
        "Modeled Python & SQL ingestion pipelines ensuring high analytical reliability.",
        "Implemented real-time decisioning in SAS RTDM and Python automations (+25% team productivity).",
      ],
    },
  },
  {
    company: "iBlue Consulting",
    role: { pt: "Analista de Desenvolvimento de Sistemas", en: "Systems Development Analyst" },
    period: { pt: "Abr/2021 – Dez/2022", en: "Apr 2021 – Dec 2022" },
    location: "Rio de Janeiro, RJ (Remoto)",
    highlights: {
      pt: [
        "Sistemas de resposta em tempo real em Python, reduzindo em 30% o tempo de entrega de análises críticas.",
        "Automação de SQL e construção de dashboards dinâmicos no Power BI para KPIs executivos.",
      ],
      en: [
        "Built real-time Python analytics services cutting critical delivery time by 30%.",
        "Automated SQL pipelines and created executive Power BI KPI dashboards.",
      ],
    },
  },
  {
    company: "Procuradoria-Geral da Fazenda Nacional (PGFN)",
    role: { pt: "Estágio em Ciência de Dados", en: "Data Science Intern" },
    period: { pt: "Fev/2019 – Abr/2021", en: "Feb 2019 – Apr 2021" },
    location: "Brasília, DF",
    highlights: {
      pt: [
        "Notebooks Python para coleta, limpeza e automação de relatórios recorrentes no setor público.",
        "Apoio a modelos analíticos e identificação de padrões históricos para apoio à decisão gerencial.",
      ],
      en: [
        "Developed Python notebooks for automated public-sector data cleaning and recurring reporting.",
        "Supported analytical models uncovering historical patterns for executive decision-making.",
      ],
    },
  },
];

export const educationList = [
  {
    degree: { pt: "Tecnólogo em Big Data e Inteligência Analítica", en: "Degree in Big Data & Analytical Intelligence" },
    school: "Centro Universitário IESB · Brasília, DF",
    period: "2023 – 2025",
    detail: {
      pt: "Projeto integrador com pipeline Python, Star Schema em DuckDB e dados abertos; prática em Spark, Hadoop, AWS, R e SAS.",
      en: "Capstone Python data pipeline with DuckDB Star Schema & open gov data; hands-on with Spark, Hadoop, AWS, R & SAS.",
    },
  },
  {
    degree: { pt: "Bacharelado em Ciência de Dados e Inteligência Artificial", en: "B.Sc. in Data Science & Artificial Intelligence" },
    school: "Centro Universitário IESB · Brasília, DF",
    period: "2019 – 2023",
    detail: {
      pt: "Base sólida em estatística, matemática aplicada, Machine Learning, visualização de dados e modelagem preditiva.",
      en: "Strong foundation in statistics, applied mathematics, Machine Learning, data visualization & predictive modeling.",
    },
  },
];

export const stackGroups = [
  {
    title: { pt: "Dados, BI & Analytics", en: "Data, BI & Analytics" },
    items: ["Python", "SQL", "Power BI", "DuckDB", "Polars", "Pandas", "SAS RTDM / ID", "scikit-learn", "Streamlit"],
  },
  {
    title: { pt: "Backend, APIs & Automação", en: "Backend, APIs & Automation" },
    items: ["FastAPI", "PostgreSQL", "Go", "Rust", "Django", "Redis", "Apify SDK", "OpenAPI 3.0", "Docker"],
  },
  {
    title: { pt: "Frontend, IA & Segurança", en: "Frontend, AI & Security" },
    items: ["TypeScript", "React", "Next.js", "Tailwind CSS", "LLM Agents / MCP", "Nuclei / OSINT", "GitHub Actions", "Vercel"],
  },
];
