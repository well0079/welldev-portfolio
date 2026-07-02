export const projects = {
  section: {
    ariaLabel: "Projetos",
    eyebrow: "Trabalhos",
    title: { lead: "Projetos que", accent: "falam por si." },
    description: "Uma seleção de produtos digitais construídos com obsessão por performance, arquitetura e detalhe.",
    cta: { label: "Ver tudo", href: "https://github.com/well0079" },
  },
  items: [
    { id: "funil-agil", title: "Funil Ágil", category: "Fintech",
      description: "Funil de empréstimo pessoal com integração PIX via Paradise API, serverless functions na Vercel e polling de status em tempo real.",
      technologies: ["JavaScript", "Vercel", "Node.js", "PIX API"], accent: "from-chart-1 to-chart-2", featured: true,
      repository: "https://github.com/well0079/agil-funnel", liveDemo: "https://agil-funnel.vercel.app" },
    { id: "royal-deck", title: "Royal Deck", category: "SaaS / Games",
      description: "Plataforma de ferramentas para Clash Royale com painel de usuário, integração PIX, webhook de pagamento e persistência de transações.",
      technologies: ["React", "TanStack", "Supabase", "Paradise API"], accent: "from-chart-2 to-chart-3", featured: false,
      repository: "#", liveDemo: "https://royal-deck.lovable.app" },
    { id: "pix-persistence", title: "PIX Persistence", category: "Backend",
      description: "Sistema de persistência de transações PIX com webhook, tabela de registros e atualização automática de status.",
      technologies: ["Node.js", "PostgreSQL", "Webhook", "API REST"], accent: "from-chart-3 to-chart-4", featured: true,
      repository: "https://github.com/well0079/pix-persistence-perfected", liveDemo: "https://github.com/well0079/pix-persistence-perfected" },
  ],
};