import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    slug: "autodocs-ultimate",
    title: "AutoDocs Ultimate — Sistema de Entregas Técnicas",
    subtitle:
      "Plataforma completa de agendamento via chatbot/web, leitura de XML e PDFs, e automação documental",
    featured: true,
    category: "sistemas-corporativos",
    categoryLabel: "Sistema em Produção",
    status: "em-producao",
    statusLabel: "Em uso real",
    summary:
      "Plataforma web usada na rotina de entregas técnicas de veículos: permite agendar pelo painel ou via chatbot, lê automaticamente XMLs de NF-e e PDFs (DANFE e propostas), gera os documentos prontos da entrega e dispara confirmações por WhatsApp, e-mail e Google Forms.",
    plainBenefit:
      "Reúne em um único sistema o agendamento das entregas (inclusive por chatbot) e o preenchimento automático da papelada a partir de XML e PDF — sem digitação manual.",
    problem:
      "A rotina de entregas técnicas envolve controlar horários, chassis, acessórios, pendências e ainda preencher diversos documentos por veículo — o que, sem automação, consome horas e gera erros manuais.",
    objective:
      "Unificar o agendamento das entregas (via web e chatbot) e a geração automática de documentos em uma plataforma única, organizada por filial e simples para a equipe.",
    solution:
      "Sistema completo que importa dados direto de arquivos XML de NF-e e PDFs (DANFE e propostas), agenda entregas por chatbot ou painel, preenche modelos Word/Excel/LibreOffice e gera pacotes .zip ou PDFs prontos, integrando Google Forms, WhatsApp e e-mail.",
    features: [
      "Agendamento de entregas pelo painel web ou via Chatbot guiado",
      "Leitura automática de arquivos XML (NF-e) e PDFs (DANFE e propostas) sem digitação manual",
      "Preenchimento automático de documentos Word, Excel e LibreOffice (.docx, .odt, .ods, .xlsx) com download em .zip ou impressão em PDF",
      "Integração automática com Google Forms configurável por filial (envio unitário ou em lote)",
      "Confirmações por WhatsApp e e-mail (SMTP por loja), chat interno e histórico auditável",
      "Gestão multi-loja com perfis de acesso e cadastro flexível de vendedores com migração em 1 clique",
    ],
    confirmedTechnologies: [
      "Python",
      "Flask",
      "Gunicorn",
      "SQLite (WAL)",
      "XML (NF-e)",
      "pdfplumber",
      "Chatbot",
      "Tailwind CSS",
      "Alpine.js",
      "HTMX",
      "LibreOffice Headless",
      "Redis",
    ],
    technologyNote:
      "Plataforma web em Python/Flask com leitura de XML (NF-e) e PDFs (pdfplumber), agendamento via chatbot, conversão via LibreOffice Headless, SQLite em modo WAL e suporte opcional a Redis.",
    technicalNotes:
      "Plataforma 100% web stateless e API-First (/api/v1/* com OpenAPI e healthchecks /healthz e /readyz), segurança Zero Trust com revalidação no banco a cada requisição, RBAC em 5 níveis com proteção Anti-IDOR por loja, PBKDF2-SHA256 (260 mil iterações), CSRF, rate limiting e suíte de testes automatizados (unittest).",
    repoUrl: "https://github.com/isarloiola/autodocs_ultimate",
    liveUrl: null,
    apiDocsUrl: null,
    currentState:
      "Sistema em uso real no ambiente corporativo, com código-base e suíte de testes mantidos no GitHub.",
    screenshot: {
      src: null,
      alt: "Esquema visual do fluxo completo do AutoDocs Ultimate — Sistema de Entregas Técnicas",
      caption:
        "Visão ilustrativa do fluxo completo (Chatbot/Web + XML/PDF + Geração de Documentos) — por boas práticas de proteção de dados (LGPD), exemplos operacionais são apresentados de forma ilustrativa.",
      isConceptualFallback: true,
      schematicVariant: "autodocs",
    },
    demo: {
      url: "https://github.com/isarloiola/autodocs_ultimate",
      label: "Ver código no GitHub",
      note: "Código-base e documentação técnica públicos no GitHub. Também posso apresentar o funcionamento em conversa.",
    },
  },
  {
    slug: "hokage22b",
    title: "Hokage22B",
    subtitle: "Plataforma digital de conhecimento, Passaporte verificado, Bot no Telegram e API aberta",
    category: "ecossistema-digital",
    categoryLabel: "Plataforma Digital",
    status: "em-producao",
    statusLabel: "No ar",
    summary:
      "Projeto digital criado do zero reunindo publicações práticas sobre Inteligência Artificial e Web3, página de perfil verificado (Passaporte), Bot no Telegram com Supabase Edge Functions e uma API aberta gratuita.",
    plainBenefit:
      "Reúne conteúdos educativos, automação via Bot do Telegram e uma infraestrutura aberta que já roda ao vivo com custo zero de servidor.",
    problem:
      "Muitas pessoas têm dificuldade para entender na prática temas novos como Inteligência Artificial e Web3/Pi Network sem cair em conteúdos confusos ou inseguros.",
    objective:
      "Criar um portal claro com materiais educativos acessíveis, perfil digital verificável, bot no Telegram e ferramentas prontas para integrar recursos sem precisar manter servidor dedicado.",
    solution:
      "Portal publicado online com sistema de Passaporte do Pioneiro, catálogo de materiais (como o guia IA na Prática), Bot do Telegram rodando em Edge Functions e área /construir com API pública e Widget v2.",
    features: [
      "Página de Passaporte digital com perfil, redes e materiais públicos",
      "Bot do Telegram integrado com Supabase Edge Functions",
      "Publicações e guias práticos sobre IA e ecossistema Pi Network",
      "API aberta (/construir) com validador POST Anti-Golpe, conversor e Widget v2",
    ],
    confirmedTechnologies: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Supabase",
      "Edge Functions",
      "Telegram Bot",
      "GitHub Pages",
      "REST API",
      "Web3",
      "Pi Network",
    ],
    technologyNote:
      "Opera em produção com GitHub Pages + Supabase Edge Functions (incluindo Bot do Telegram, API v2 aberta, Widget v2 e SDK ESM/TypeScript).",
    technicalNotes:
      "Arquitetura de custo zero (GitHub Pages + Supabase Edge Functions), Bot do Telegram em Edge Function, API pública com ETag e cache em borda (/construir), SDK ESM + .d.ts e Starter Kit open source.",
    repoUrl: "https://github.com/isarloiola/hokage22b",
    liveUrl: "https://hokage22b.com",
    apiDocsUrl: "https://hokage22b.com/construir",
    currentState:
      "No ar e em evolução contínua — inclusive a seção Hokage22B deste portfólio consome os dados públicos dela ao vivo.",
    screenshot: {
      src: null,
      alt: "Esquema visual da plataforma Hokage22B",
      caption:
        "Estrutura da plataforma conectando conteúdos educativos, Passaporte digital, Bot no Telegram e API aberta em hokage22b.com/construir.",
      isConceptualFallback: true,
      schematicVariant: "hokage",
    },
    demo: {
      url: "https://hokage22b.com",
      label: "Acessar Hokage22B online",
      note: "Projeto público no ar — você também pode testar a API aberta em hokage22b.com/construir.",
    },
  },
  {
    slug: "cpd-core",
    title: "CPD Core",
    subtitle: "Painel interno que centraliza atalhos, avisos, ramais, CEP, CNPJ e rede",
    category: "ferramentas-internas",
    categoryLabel: "Produtividade Interna",
    status: "em-evolucao",
    statusLabel: "Código aberto",
    summary:
      "Painel de produtividade para equipes de TI e escritórios, reunindo em um só lugar os sistemas da empresa, aviso de quedas em tempo real, busca de CEP/CNPJ e troca rápida de textos ou imagens na rede.",
    plainBenefit:
      "Evita que a equipe fique abrindo dezenas de abas ou perdendo tempo procurando ramal, CEP ou link de sistema interno.",
    problem:
      "No dia a dia de empresas e equipes de TI, ferramentas úteis (links internos, ramais, consulta de CEP/CNPJ e envio rápido de arquivos entre computadores) ficam espalhadas.",
    objective:
      "Criar um portal interno leve, que rode direto sem instalações pesadas e centralize as tarefas rápidas da equipe.",
    solution:
      "Aplicação web rápida desenvolvida em Python puro (sem depender de bibliotecas externas pesadas), com verificação automática se os sistemas da empresa estão no ar e ferramentas integradas.",
    features: [
      "Central de atalhos que verifica automaticamente se cada sistema está online",
      "Mural de avisos e lista de ramais da equipe em fácil acesso",
      "Buscador de CEP e consulta cadastral de CNPJ integrados",
      "Troca rápida de textos e imagens (Cola Rápida) entre computadores da mesma rede",
    ],
    confirmedTechnologies: ["Python", "HTML5", "CSS3", "JavaScript"],
    technologyNote:
      "Feito com Python (biblioteca padrão, zero dependências externas) + HTML5, CSS3 e JavaScript puro.",
    technicalNotes:
      "Servidor HTTP multithread nativo em Python (ThreadingHTTPServer) com checagem paralela de status/latência via ThreadPoolExecutor e interface responsiva sem frameworks pesados.",
    repoUrl: "https://github.com/isarloiola/cpd_core",
    liveUrl: null,
    apiDocsUrl: null,
    currentState:
      "Disponível publicamente no GitHub como ferramenta leve para redes locais e equipes de TI.",
    screenshot: {
      src: null,
      alt: "Esquema visual do painel interno CPD Core",
      caption:
        "Visão dos módulos do painel interno: monitoramento de sistemas, mural/ramais, CEP/CNPJ e rede local.",
      isConceptualFallback: true,
      schematicVariant: "cpd",
    },
    demo: {
      url: "https://github.com/isarloiola/cpd_core",
      label: "Ver código no GitHub",
      note: "Projeto aberto no GitHub com instruções para rodar localmente em segundos.",
    },
  },
  {
    slug: "orion-vision",
    title: "Orion Vision — EPI Connect",
    subtitle:
      "Landing page conceitual de produto para tecnologia vestível e segurança industrial",
    category: "landing-page",
    categoryLabel: "Landing Page & UI",
    status: "em-evolucao",
    statusLabel: "Conceito Front-end",
    summary:
      "Landing page comercial criada como estudo conceitual para apresentar um capacete inteligente de segurança industrial com sensores e telemetria — demonstrando design de interface, narrativa de produto e layout responsivo.",
    plainBenefit:
      "Demonstra na prática a criação de páginas comerciais de alto impacto visual para apresentar produtos e serviços com clareza.",
    problem:
      "Produtos técnicos ou inovadores precisam ser explicados de forma visual e convincente em poucos segundos para despertar interesse comercial.",
    objective:
      "Criar uma página de apresentação de alto impacto visual que traduza recursos complexos de hardware/IoT em benefícios fáceis de entender.",
    solution:
      "Landing page estruturada em blocos narrativos (visão, hardware, sensores, setores e planos), combinando tipografia de contraste, estética tecnológica escura e navegação responsiva.",
    features: [
      "Narrativa visual estruturada por seções de produto e benefícios",
      "Layout escuro de alto contraste voltado à apresentação comercial",
      "Seções dedicadas a sensores, especificações técnicas e setores de aplicação",
      "Estrutura responsiva em HTML semântico e Tailwind CSS",
    ],
    confirmedTechnologies: ["HTML5", "Tailwind CSS", "CSS3", "JavaScript"],
    technologyNote:
      "Desenvolvido em HTML5, Tailwind CSS e JavaScript puro para carregamento leve em hospedagem estática.",
    technicalNotes:
      "Projeto conceitual de front-end e apresentação comercial focado em storytelling visual de produto, em evolução para atualização estética ao padrão atual.",
    repoUrl: "https://github.com/isarloiola/cyber-hat",
    liveUrl: "https://isarloiola.github.io/cyber-hat",
    apiDocsUrl: null,
    currentState:
      "Landing page publicada no GitHub Pages e código-fonte aberto no GitHub, em evolução visual e interativa para padrão comercial de alta conversão.",
    screenshot: {
      src: null,
      alt: "Esquema visual da estrutura da landing page Orion Vision — EPI Connect",
      caption:
        "Estrutura conceitual da landing page de apresentação comercial de produto.",
      isConceptualFallback: true,
      schematicVariant: "orion",
    },
    demo: {
      url: "https://isarloiola.github.io/cyber-hat",
      label: "Acessar página online",
      note: "Landing page publicada no GitHub Pages — código-fonte disponível publicamente no GitHub.",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProject(): ProjectItem {
  return projects.find((project) => project.featured) ?? projects[0]!;
}
