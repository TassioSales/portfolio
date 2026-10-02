export type Theme = "Sistemas distribuídos" | "Bancos de dados" | "Colaboração em tempo real" | "Ferramentas de engenharia" | "Segurança";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  /** One paragraph: what it is and why it is hard. */
  about: string;
  /** What building it shows. */
  shows: string[];
  /** The number worth remembering, measured on the author's machine. */
  metric: { value: string; label: string };
  stack: string[];
  themes: Theme[];
  tests: number;
  /** Colours of the project's own interface, used on its card. */
  palette: { bg: string; ink: string; accent: string; soft: string };
  run: string;
  port: number;
};

const GITHUB = "https://github.com/TassioSales";
export const repo = (p: Project) => `${GITHUB}/${p.slug}`;
export const profile = GITHUB;

export const projects: Project[] = [
  {
    slug: "simulacra",
    name: "simulacra",
    tagline: "Teste de sistemas distribuídos por simulação determinística",
    about: "Roda um cluster inteiro dentro de um único processo, com rede, disco, relógio e quedas simulados a partir de uma semente. A mesma semente reproduz exatamente a mesma falha, quantas vezes for preciso.",
    shows: [
      "Uma implementação de Raft com cinco bugs clássicos que podem ser ligados um a um",
      "Verificador de linearizabilidade (Wing e Gong) sobre o histórico de operações",
      "Redução automática de um caso de falha ao menor cenário que ainda falha",
    ],
    metric: { value: "8.000+", label: "sementes sem violação no Raft correto; os bugs caem em menos de 25" },
    stack: ["Go", "React", "TypeScript", "SSE"],
    themes: ["Sistemas distribuídos", "Ferramentas de engenharia"],
    tests: 66,
    palette: { bg: "#0b1020", ink: "#e6ecff", accent: "#5eead4", soft: "#17203a" },
    run: "run.bat",
    port: 7777,
  },
  {
    slug: "razao",
    name: "razao",
    tagline: "Livro-razão de partidas dobradas com commit em grupo",
    about: "Um motor contábil em que dinheiro nunca aparece nem some: toda transação debita e credita na mesma medida, o histórico é encadeado por hash e nada pode ser alterado depois de gravado.",
    shows: [
      "Um único escritor que agrupa transações e grava o lote em quatro idas ao Postgres",
      "Reservas em duas fases, idempotência e auditoria que detecta adulteração",
      "Otimização medida: de 156 para 11.386 transações por segundo",
    ],
    metric: { value: "73×", label: "mais vazão com commit em grupo: 11.386 tx/s com escrita durável" },
    stack: ["Go", "PostgreSQL", "pgx", "React"],
    themes: ["Bancos de dados", "Sistemas distribuídos"],
    tests: 18,
    palette: { bg: "#f4efe4", ink: "#1c2a26", accent: "#0f766e", soft: "#e2dccb" },
    run: "run.bat",
    port: 7878,
  },
  {
    slug: "mesa",
    name: "mesa",
    tagline: "Quadro kanban colaborativo que funciona sem internet",
    about: "Cada alteração é gravada primeiro no aparelho. Quando a rede volta, todas as cópias convergem para o mesmo quadro, sem tela de conflito e sem \"a versão de quem salvou por último\".",
    shows: [
      "CRDTs escritos do zero: texto (RGA), registros, ordenação fracionária, relógios de Lamport",
      "Sincronização por WebSocket com vetores de versão, e entre abas mesmo offline",
      "Cursores remotos ancorados em caracteres e viagem no tempo pelo histórico",
    ],
    metric: { value: "0", label: "telas de conflito: edições simultâneas sempre convergem" },
    stack: ["TypeScript", "React", "Go", "WebSocket", "IndexedDB"],
    themes: ["Colaboração em tempo real", "Sistemas distribuídos"],
    tests: 32,
    palette: { bg: "#fbf6ea", ink: "#1a1a1a", accent: "#ffd166", soft: "#ffe08a" },
    run: "run.bat",
    port: 7979,
  },
  {
    slug: "plano",
    name: "plano",
    tagline: "Leitor de planos de execução do PostgreSQL",
    about: "Cole um EXPLAIN e veja onde o tempo foi gasto, o que está errado e como corrigir. Ligado a um banco, testa um índice dentro de uma transação que é desfeita no fim.",
    shows: [
      "Analisador dos formatos texto e JSON do EXPLAIN, com tempo próprio de cada nó",
      "Diagnósticos que evitam falsos positivos (estimativas sob LIMIT, varreduras baratas)",
      "\"E se houvesse este índice?\" respondido de verdade, sem deixar rastro no banco",
    ],
    metric: { value: "9", label: "planos reais usados como casos de teste do analisador" },
    stack: ["TypeScript", "React", "Go", "PostgreSQL"],
    themes: ["Ferramentas de engenharia", "Bancos de dados"],
    tests: 25,
    palette: { bg: "#0f2a4a", ink: "#eaf2ff", accent: "#7cc4ff", soft: "#1b3d66" },
    run: "run.bat",
    port: 7676,
  },
  {
    slug: "trilha",
    name: "trilha",
    tagline: "Coletor de traces que aponta a causa da lentidão",
    about: "Recebe spans no formato do OpenTelemetry, monta cada requisição como uma árvore e diz o que há de errado nela: consultas repetidas em laço, chamadas em série que podiam ser paralelas, a origem de um erro.",
    shows: [
      "Ingestão OTLP/HTTP e propagação de contexto no padrão W3C",
      "Tempo próprio, caminho crítico e cinco tipos de diagnóstico automático",
      "Uma loja de oito serviços reais para provocar cada problema e vê-lo ser detectado",
    ],
    metric: { value: "5", label: "diagnósticos automáticos, do N+1 ao gargalo no caminho crítico" },
    stack: ["Go", "OpenTelemetry", "React", "TypeScript"],
    themes: ["Ferramentas de engenharia", "Sistemas distribuídos"],
    tests: 13,
    palette: { bg: "#0d1b1e", ink: "#e3f4f1", accent: "#2dd4bf", soft: "#16302f" },
    run: "run.bat",
    port: 7474,
  },
  {
    slug: "cifra",
    name: "cifra",
    tagline: "Cofre de senhas com criptografia de ponta a ponta",
    about: "O servidor guarda tudo e não consegue ler nada. A senha mestra nunca sai do navegador, e o que chega ao banco já é texto cifrado, inclusive nos itens compartilhados entre pessoas.",
    shows: [
      "Hierarquia de chaves: Argon2id, HKDF, AES-256-GCM e ECDH para compartilhar",
      "Revogação que troca a chave do item, e código de segurança contra troca de chave pública",
      "Três ataques de um servidor desonesto executados e recusados na própria interface",
    ],
    metric: { value: "3", label: "ataques de um servidor desonesto executados e recusados" },
    stack: ["TypeScript", "WebCrypto", "Go", "SQLite", "React"],
    themes: ["Segurança"],
    tests: 38,
    palette: { bg: "#f3f0fa", ink: "#16122b", accent: "#6b4bff", soft: "#c9f26b" },
    run: "run.bat",
    port: 7575,
  },
  {
    slug: "pauta",
    name: "pauta",
    tagline: "Editor de texto colaborativo, do CRDT ao cursor",
    about: "Várias pessoas escrevem e formatam o mesmo documento ao mesmo tempo, mesmo offline. O CRDT, a formatação concorrente e o próprio editor foram escritos do zero, sem biblioteca de editor.",
    shows: [
      "Formatação por intervalos ancorados em caracteres, no estilo do artigo Peritext",
      "Um contenteditable em que o navegador nunca edita: cada tecla vira um comando",
      "Comentários presos ao texto, desfazer por pessoa e histórico com régua",
    ],
    metric: { value: "5", label: "casos clássicos de edição concorrente que convergem, ao vivo" },
    stack: ["TypeScript", "React", "Go", "WebSocket", "IndexedDB"],
    themes: ["Colaboração em tempo real", "Sistemas distribuídos"],
    tests: 31,
    palette: { bg: "#efeae0", ink: "#151515", accent: "#d6293e", soft: "#ffe57a" },
    run: "run.bat",
    port: 7272,
  },
  {
    slug: "fila",
    name: "fila",
    tagline: "Fila de jobs sobre PostgreSQL",
    about: "Um job é uma linha; reservar é um UPDATE que pula o que outros workers já pegaram. Sem Redis nem outro serviço, e enfileirar pode fazer parte da mesma transação dos dados do negócio.",
    shows: [
      "Reserva com SKIP LOCKED, batimento e resgate do trabalho de um worker que caiu",
      "Retentativas com espera crescente, agendamentos e chave única",
      "Resultado atrasado de um worker que perdeu a reserva é descartado",
    ],
    metric: { value: "3.180", label: "jobs por segundo, com zero execuções duplicadas em 20 mil" },
    stack: ["Go", "PostgreSQL", "pgx", "React"],
    themes: ["Sistemas distribuídos", "Bancos de dados"],
    tests: 12,
    palette: { bg: "#e9e7e1", ink: "#121212", accent: "#ff5a1f", soft: "#ffc21a" },
    run: "run.bat",
    port: 7373,
  },
  {
    slug: "busca",
    name: "busca",
    tagline: "Motor de busca de texto, com a conta à mostra",
    about: "Índice invertido, ranqueamento BM25 e correção de erros de digitação escritos do zero, sem biblioteca de busca. Cada resultado mostra a soma que o colocou naquela posição.",
    shows: [
      "Análise de texto em português: acentos, plurais e palavras vazias",
      "Frases exatas, exclusão, prefixo, facetas e trechos destacados",
      "Tolerância a erros com índice de trigramas e distância de edição",
    ],
    metric: { value: "~1 ms", label: "por consulta em 50 mil documentos, com facetas e destaques" },
    stack: ["Go", "React", "TypeScript"],
    themes: ["Bancos de dados", "Ferramentas de engenharia"],
    tests: 15,
    palette: { bg: "#f2f5fb", ink: "#0b1b3f", accent: "#1d3fff", soft: "#c6ff3d" },
    run: "run.bat",
    port: 7171,
  },
  {
    slug: "lume",
    name: "lume",
    tagline: "Banco chave-valor em árvore LSM",
    about: "Log de escrita antecipada, tabela em memória, arquivos ordenados com filtro de Bloom e compactação em níveis, só com a biblioteca padrão. O painel mostra a árvore trabalhando.",
    shows: [
      "Recuperação depois de uma queda, inclusive com o log cortado no meio de um registro",
      "Compactação que descarta o que foi sobrescrito, sem deixar arquivos órfãos",
      "O caminho de cada leitura: onde procurou e quando o filtro evitou o disco",
    ],
    metric: { value: "185 mil", label: "escritas por segundo; reabre 113 MB em 18 ms" },
    stack: ["Go", "React", "TypeScript"],
    themes: ["Bancos de dados"],
    tests: 10,
    palette: { bg: "#130f0c", ink: "#f7ecdd", accent: "#ff6b1a", soft: "#ffd23f" },
    run: "run.bat",
    port: 6767,
  },
];

export const themes: Theme[] = ["Sistemas distribuídos", "Bancos de dados", "Colaboração em tempo real", "Ferramentas de engenharia", "Segurança"];

export const totals = {
  projects: projects.length,
  tests: projects.reduce((n, p) => n + p.tests, 0),
  lines: 54,
};
