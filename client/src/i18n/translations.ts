export const en = {
  meta: {
    title: "Sam Silva — Systems, Players & Desktops",
    description:
      "Sam Silva builds whole systems — Vervfy, a personal music player on the web, and Novae-OS, a browser desktop environment.",
  },
  nav: {
    about: "About",
    vervfy: "Vervfy",
    novae: "Novae-OS",
    inside: "Inside",
    github: "GitHub",
    contact: "Contact",
    menu: "Menu",
    language: "Language",
  },
  hero: {
    status: "coding and learning languages",
    intro:
      "I build whole systems, not mockups — a personal music player with its own backend, and a desktop environment that runs in a browser tab.",
    ctaWork: "See the work",
    liveBadge: "Vervfy · live",
  },
  about: {
    eyebrow: "About",
    titlePre: "An engineer who ships",
    titleAccent: "the whole machine.",
    description:
      "I'm Sam — a developer who likes to take an idea all the way from the first line of a backend to the last pixel of the interface. Most of my work lives in the browser: players, desktops, apps that feel like apps.",
    systemLog: "System log",
    traits: [
      {
        title: "Build from the ground up",
        body: "Auth, streaming, storage, UI — I'd rather own the whole stack than glue together someone else's.",
      },
      {
        title: "Always learning",
        body: "New languages, human or programming. Every project is a reason to learn one more.",
      },
      {
        title: "Detail as default",
        body: "Keyboard shortcuts, offline fallbacks, byte-range seeking. The small things make software feel alive.",
      },
    ],
    timeline: [
      { date: "2026 · 05", text: "Started on GitHub" },
      { date: "2026 · 07", text: "Shipped Novae-OS, a desktop in the browser" },
      { date: "2026 · 09", text: "Started Vervfy — FastAPI + Next.js" },
      { date: "Now", text: "Building, refining, learning" },
    ],
  },
  vervfy: {
    featured: "02 / Featured",
    intro:
      "Your personal music player for the web. Upload your own tracks — whole folders if you like — and stream them back through a player with synced lyrics, a live visualizer, and a library that's actually yours.",
    liveBold: "Live in production at vervfy.com",
    liveRest:
      "— with registration, per-account libraries and authenticated streaming running today, not just in a demo.",
    highlights: [
      { k: "15+", v: "audio formats" },
      { k: "4", v: "languages in UI" },
      { k: "∞", v: "your own library" },
    ],
    openSite: "Open vervfy.com",
    source: "Source",
    archHeading: "How it's built",
    arch: [
      {
        title: "Frontend & backend",
        body: "Next.js 16 / React 19 / TypeScript on the front, a Python FastAPI service behind it — REST endpoints for library, auth, lyrics and playback, with a Zustand store driving the player.",
      },
      {
        title: "Audio storage & streaming",
        body: "Song uploads go to a private Backblaze B2 bucket; user-uploaded artist photos stay in Supabase Storage. Playback uses signed, authenticated leases with HTTP byte-range support (206 Partial Content), so seeking works and files are never public.",
      },
      {
        title: "Database & authentication",
        body: "PostgreSQL (via Supabase) with Alembic migrations. bcrypt password hashing, revocable signed sessions, CSRF tokens on mutating routes, and Redis-backed rate limiting. Every library row is tenant-owned — accounts can't see each other's data.",
      },
      {
        title: "Deployment",
        body: "Render hosts both services — the Next.js frontend and the FastAPI backend — with Redis for rate limits and short-lived tokens, HTTPS-only cookies in production, and GitHub Actions CI running the backend test suite on every push.",
      },
    ],
    artistAlt:
      "Vervfy artist library page for AJ Vitanzza with albums, songs, and artist controls",
  },
  novae: {
    featured: "03 / Featured",
    intro:
      "A functional desktop environment that lives in a browser tab. Boot animation, login, a real window manager — drag, resize, minimize — a dock, a menu bar, and eight working apps, all in pure HTML, CSS and JavaScript.",
    features: [
      "Window manager",
      "Dock & menu bar",
      "Boot + login",
      "Novae Browse",
      "Novae Sound",
      "Novae Files",
      "Novae Code (live preview)",
      "Themes & wallpapers",
    ],
    githubCta: "View on GitHub",
    hint: "Click the dock. Drag the window.",
    menuFile: "File",
    menuEdit: "Edit",
    menuView: "View",
    close: "Close",
    appCalculator: "Calculator",
    appSettings: "Settings",
    filesSidebar: ["Desktop", "Documents", "Music", "Downloads"],
    weekdays: ["S", "M", "T", "W", "T", "F", "S"],
    textBody: "A functional web-based desktop inspired by macOS Tahoe and Arch Linux.",
    settingsRows: [
      ["Theme", "Dark"],
      ["Wallpaper", "Navy Aurora"],
      ["System", "Web · ES modules"],
      ["Storage", "localStorage"],
    ],
  },
  features: {
    eyebrow: "Inside Vervfy",
    titlePre: "What's",
    titleAccent: "under the glass.",
    description:
      "Four systems working together. Pick one — every demo below actually works.",
    tryRight: "→ try it on the right",
    tryBelow: "↓ try it below",
    items: [
      {
        label: "Playback",
        title: "A player that isn't an afterthought",
        body: "Queue with “up next”, shuffle and repeat, a mini player, authenticated byte-range seeking, system media controls and a keyboard shortcut for everything.",
        points: ["Byte-range streaming (206)", "Queue & mini player", "System media keys", "Full keyboard nav"],
      },
      {
        label: "Lyrics",
        title: "Synced lyrics, from the file or the web",
        body: "Vervfy reads embedded ID3 lyrics first — plain and synced — then looks up the rest through LRCLIB. Fetched lyrics stay in your browser for three days, never on your account.",
        points: ["Embedded ID3 (USLT)", "LRCLIB fallback", "Browser-only cache", "Custom lyrics saved to you"],
      },
      {
        label: "Visualizer",
        title: "Your music, drawn in light",
        body: "A Web Audio API visualizer that reacts to whatever's playing, sitting behind the artwork like an equalizer carved into glass.",
        points: ["Web Audio API", "Real-time spectrum", "Artwork backdrop"],
      },
      {
        label: "Accounts",
        title: "Your library, isolated and locked",
        body: "Its own auth: registration, bcrypt-hashed passwords, revocable signed sessions, CSRF protection and Redis-backed rate limiting. Every account gets a fully separate library.",
        points: ["bcrypt (12 rounds)", "Revocable sessions", "CSRF protection", "Isolated libraries"],
      },
    ],
    playback: {
      seek: "Seek",
      shuffle: "Shuffle",
      previous: "Previous track",
      play: "Play",
      pause: "Pause",
      next: "Next track",
      repeat: "Repeat",
      like: "Like track",
      volume: "Volume",
      upNext: "up next",
    },
    lyrics: {
      heading: "synced · click a line to jump",
      playDemo: "Play lyrics demo",
      pauseDemo: "Pause lyrics demo",
      footer: "embedded ID3 USLT · synced timestamps · LRCLIB fallback",
    },
    visualizer: {
      label: "web audio · analyser node",
      playSound: "Play a sound",
      stopSound: "Stop sound",
      canvasLabel: "Live audio spectrum visualizer",
      fallback:
        "Sound blocked by the browser — showing the simulated spectrum instead.",
      playing:
        "A synth loop is playing through an AnalyserNode — real audio, drawn live. Stop it any time.",
      idle:
        "Press play: a synth loop runs through the Web Audio analyser and the bars react to real audio.",
    },
    accounts: {
      heading: "Try the sign-in flow",
      sub: "A front-end demo of Vervfy's account step — nothing is sent or stored.",
      nameLabel: "name",
      emailLabel: "email",
      errorInvalidEmail: "That email doesn't look complete — check it and retry.",
      checking: "Checking…",
      signIn: "Sign in (demo)",
      unlocked: "Library unlocked",
      signedInAs: "signed in as",
      yourTracks: "Your tracks",
      yourPlaylists: "Your playlists",
      othersLibrary: "Anyone else's library",
      access: "access ✓",
      blocked: "blocked ✕",
      signOut: "Sign out and try again",
    },
  },
  github: {
    eyebrow: "Live from GitHub",
    titlePre: "Always",
    titleAccent: "committing.",
    description:
      "Pulled live from the public GitHub API — repositories, contributions and the latest activity.",
    contributionsLabel: "Contributions · last 365 days",
    from: "from",
    publicRepos: "public repos",
    less: "less",
    more: "more",
    recentActivity: "Recent activity",
    noDescription: "No description.",
    pushedPrefix: "pushed",
    onDate: "on",
  },
  contact: {
    eyebrow: "06 / Contact",
    titlePre: "Got an idea?",
    titleAccent: "Let's build it whole.",
    intro:
      "The fastest way to reach me is email — for roles, freelance work, or just to talk systems. I'm also on GitHub if you'd rather look at the code first.",
    emailLabel: "Email",
    vervfySub: "vervfy.com · live",
    builtWith: "Built with React, Tailwind & Motion",
  },
  mock: {
    syncedLyrics: "synced lyrics",
    visualizer: "visualizer",
    previous: "Previous",
    next: "Next",
    play: "Play",
    pause: "Pause",
    like: "Like",
    screenshotAlt:
      "Vervfy showing synced lyrics for Don't Stop by JYT with playback controls",
  },
  notFound: {
    title: "Page Not Found",
    body1: "Sorry, the page you are looking for doesn't exist.",
    body2: "It may have been moved or deleted.",
    goHome: "Go Home",
  },
};

export type Dictionary = typeof en;

export const ptBR: Dictionary = {
  meta: {
    title: "Sam Silva — Sistemas, Players e Desktops",
    description:
      "Sam Silva constrói sistemas completos — Vervfy, um player de música pessoal na web, e Novae-OS, um ambiente desktop no navegador.",
  },
  nav: {
    about: "Sobre",
    vervfy: "Vervfy",
    novae: "Novae-OS",
    inside: "Por dentro",
    github: "GitHub",
    contact: "Contato",
    menu: "Menu",
    language: "Idioma",
  },
  hero: {
    status: "codando e aprendendo idiomas",
    intro:
      "Eu construo sistemas completos, não mockups — um player de música pessoal com backend próprio e um ambiente desktop que roda em uma aba do navegador.",
    ctaWork: "Ver o trabalho",
    liveBadge: "Vervfy · no ar",
  },
  about: {
    eyebrow: "Sobre",
    titlePre: "Um engenheiro que entrega",
    titleAccent: "a máquina inteira.",
    description:
      "Sou o Sam — um desenvolvedor que gosta de levar uma ideia da primeira linha do backend ao último pixel da interface. A maior parte do meu trabalho vive no navegador: players, desktops, apps que parecem apps.",
    systemLog: "Log do sistema",
    traits: [
      {
        title: "Construir do zero",
        body: "Auth, streaming, armazenamento, UI — prefiro dominar a stack inteira a colar pedaços dos outros.",
      },
      {
        title: "Sempre aprendendo",
        body: "Novas linguagens, humanas ou de programação. Todo projeto é um motivo para aprender mais uma.",
      },
      {
        title: "Detalhe como padrão",
        body: "Atalhos de teclado, fallbacks offline, busca por byte-range. São os detalhes que fazem o software parecer vivo.",
      },
    ],
    timeline: [
      { date: "2026 · 05", text: "Comecei no GitHub" },
      { date: "2026 · 07", text: "Lancei o Novae-OS, um desktop no navegador" },
      { date: "2026 · 09", text: "Comecei o Vervfy — FastAPI + Next.js" },
      { date: "Agora", text: "Construindo, refinando, aprendendo" },
    ],
  },
  vervfy: {
    featured: "02 / Destaque",
    intro:
      "Seu player de música pessoal na web. Envie suas próprias faixas — pastas inteiras, se quiser — e ouça tudo de volta em um player com letra sincronizada, visualizador ao vivo e uma biblioteca que é realmente sua.",
    liveBold: "No ar em produção em vervfy.com",
    liveRest:
      "— com cadastro, bibliotecas por conta e streaming autenticado funcionando hoje, não só em uma demo.",
    highlights: [
      { k: "15+", v: "formatos de áudio" },
      { k: "4", v: "idiomas na interface" },
      { k: "∞", v: "sua própria biblioteca" },
    ],
    openSite: "Abrir vervfy.com",
    source: "Código-fonte",
    archHeading: "Como foi construído",
    arch: [
      {
        title: "Frontend & backend",
        body: "Next.js 16 / React 19 / TypeScript na frente, um serviço Python com FastAPI atrás — endpoints REST para biblioteca, auth, letras e reprodução, com uma store Zustand comandando o player.",
      },
      {
        title: "Armazenamento e streaming de áudio",
        body: "Os uploads de músicas vão para um bucket privado no Backblaze B2; as fotos de artista enviadas pelos usuários ficam no Supabase Storage. A reprodução usa leases assinados e autenticados com suporte a byte-range HTTP (206 Partial Content), então a busca funciona e os arquivos nunca são públicos.",
      },
      {
        title: "Banco de dados & autenticação",
        body: "PostgreSQL (via Supabase) com migrations Alembic. Senhas com hash bcrypt, sessões assinadas revogáveis, tokens CSRF nas rotas de escrita e rate limiting com Redis. Cada linha da biblioteca pertence a um tenant — contas não enxergam os dados umas das outras.",
      },
      {
        title: "Deploy",
        body: "A Render hospeda os dois serviços — o frontend Next.js e o backend FastAPI — com Redis para rate limits e tokens de curta duração, cookies HTTPS-only em produção e CI no GitHub Actions rodando a suíte de testes do backend a cada push.",
      },
    ],
    artistAlt:
      "Página de biblioteca de artista do Vervfy para AJ Vitanzza, com álbuns, músicas e controles do artista",
  },
  novae: {
    featured: "03 / Destaque",
    intro:
      "Um ambiente desktop funcional que vive em uma aba do navegador. Animação de boot, login, um gerenciador de janelas de verdade — arrastar, redimensionar, minimizar — um dock, uma barra de menus e oito apps funcionando, tudo em HTML, CSS e JavaScript puros.",
    features: [
      "Gerenciador de janelas",
      "Dock e barra de menus",
      "Boot + login",
      "Novae Browse",
      "Novae Sound",
      "Novae Files",
      "Novae Code (preview ao vivo)",
      "Temas e papéis de parede",
    ],
    githubCta: "Ver no GitHub",
    hint: "Clique no dock. Arraste a janela.",
    menuFile: "Arquivo",
    menuEdit: "Editar",
    menuView: "Ver",
    close: "Fechar",
    appCalculator: "Calculadora",
    appSettings: "Configurações",
    filesSidebar: ["Desktop", "Documentos", "Música", "Downloads"],
    weekdays: ["D", "S", "T", "Q", "Q", "S", "S"],
    textBody: "Um desktop funcional baseado na web, inspirado no macOS Tahoe e no Arch Linux.",
    settingsRows: [
      ["Tema", "Escuro"],
      ["Papel de parede", "Navy Aurora"],
      ["Sistema", "Web · módulos ES"],
      ["Armazenamento", "localStorage"],
    ],
  },
  features: {
    eyebrow: "Dentro do Vervfy",
    titlePre: "O que tem",
    titleAccent: "por trás do vidro.",
    description:
      "Quatro sistemas trabalhando juntos. Escolha um — todas as demos abaixo funcionam de verdade.",
    tryRight: "→ experimente à direita",
    tryBelow: "↓ experimente abaixo",
    items: [
      {
        label: "Reprodução",
        title: "Um player que não é improviso",
        body: "Fila com “a seguir”, aleatório e repetir, mini player, busca autenticada por byte-range, controles de mídia do sistema e um atalho de teclado para tudo.",
        points: ["Streaming byte-range (206)", "Fila e mini player", "Teclas de mídia do sistema", "Navegação total por teclado"],
      },
      {
        label: "Letra",
        title: "Letra sincronizada, do arquivo ou da web",
        body: "O Vervfy lê primeiro a letra embutida no ID3 — simples e sincronizada — e depois busca o resto no LRCLIB. As letras baixadas ficam no seu navegador por três dias, nunca na sua conta.",
        points: ["ID3 embutido (USLT)", "Fallback LRCLIB", "Cache só no navegador", "Letra personalizada salva na sua conta"],
      },
      {
        label: "Visualizador",
        title: "Sua música, desenhada em luz",
        body: "Um visualizador com Web Audio API que reage ao que está tocando, atrás da capa como um equalizador esculpido em vidro.",
        points: ["Web Audio API", "Espectro em tempo real", "Fundo atrás da capa"],
      },
      {
        label: "Contas",
        title: "Sua biblioteca, isolada e trancada",
        body: "Auth própria: cadastro, senhas com hash bcrypt, sessões assinadas revogáveis, proteção CSRF e rate limiting com Redis. Cada conta tem uma biblioteca totalmente separada.",
        points: ["bcrypt (12 rounds)", "Sessões revogáveis", "Proteção CSRF", "Bibliotecas isoladas"],
      },
    ],
    playback: {
      seek: "Buscar",
      shuffle: "Aleatório",
      previous: "Faixa anterior",
      play: "Tocar",
      pause: "Pausar",
      next: "Próxima faixa",
      repeat: "Repetir",
      like: "Curtir faixa",
      volume: "Volume",
      upNext: "a seguir",
    },
    lyrics: {
      heading: "sincronizada · clique em uma linha para pular",
      playDemo: "Tocar demo de letra",
      pauseDemo: "Pausar demo de letra",
      footer: "ID3 USLT embutido · timestamps sincronizados · fallback LRCLIB",
    },
    visualizer: {
      label: "web audio · nó analyser",
      playSound: "Tocar um som",
      stopSound: "Parar som",
      canvasLabel: "Visualizador de espectro de áudio ao vivo",
      fallback:
        "Som bloqueado pelo navegador — mostrando o espectro simulado.",
      playing:
        "Um loop sintetizado está tocando por um AnalyserNode — áudio real, desenhado ao vivo. Pare quando quiser.",
      idle:
        "Aperte o play: um loop sintetizado roda pelo analyser da Web Audio e as barras reagem ao áudio real.",
    },
    accounts: {
      heading: "Experimente o fluxo de login",
      sub: "Uma demo front-end da etapa de conta do Vervfy — nada é enviado ou armazenado.",
      nameLabel: "nome",
      emailLabel: "e-mail",
      errorInvalidEmail: "Esse e-mail parece incompleto — confira e tente de novo.",
      checking: "Verificando…",
      signIn: "Entrar (demo)",
      unlocked: "Biblioteca desbloqueada",
      signedInAs: "entrou como",
      yourTracks: "Suas músicas",
      yourPlaylists: "Suas playlists",
      othersLibrary: "Biblioteca de outra pessoa",
      access: "acesso ✓",
      blocked: "bloqueado ✕",
      signOut: "Sair e tentar de novo",
    },
  },
  github: {
    eyebrow: "Ao vivo do GitHub",
    titlePre: "Sempre",
    titleAccent: "comitando.",
    description:
      "Puxado ao vivo da API pública do GitHub — repositórios, contribuições e a atividade mais recente.",
    contributionsLabel: "Contribuições · últimos 365 dias",
    from: "de",
    publicRepos: "repositórios públicos",
    less: "menos",
    more: "mais",
    recentActivity: "Atividade recente",
    noDescription: "Sem descrição.",
    pushedPrefix: "push",
    onDate: "em",
  },
  contact: {
    eyebrow: "06 / Contato",
    titlePre: "Tem uma ideia?",
    titleAccent: "Vamos construir por inteiro.",
    intro:
      "A forma mais rápida de falar comigo é por e-mail — para vagas, freelas ou só para conversar sobre sistemas. Também estou no GitHub, se preferir ver o código primeiro.",
    emailLabel: "E-mail",
    vervfySub: "vervfy.com · no ar",
    builtWith: "Feito com React, Tailwind & Motion",
  },
  mock: {
    syncedLyrics: "letra sincronizada",
    visualizer: "visualizador",
    previous: "Anterior",
    next: "Próxima",
    play: "Tocar",
    pause: "Pausar",
    like: "Curtir",
    screenshotAlt:
      "Vervfy mostrando a letra sincronizada de Don't Stop, do JYT, com controles de reprodução",
  },
  notFound: {
    title: "Página não encontrada",
    body1: "Desculpe, a página que você procura não existe.",
    body2: "Ela pode ter sido movida ou excluída.",
    goHome: "Ir para o início",
  },
};

export const dictionaries: Record<"en" | "pt-BR", Dictionary> = {
  en,
  "pt-BR": ptBR,
};
