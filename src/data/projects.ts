import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    slug: "autodocs-ultimate",
    title: "AutoDocs Ultimate — Sistema de Entregas Técnicas",
    subtitle:
      "Plataforma completa de agendamento, gestão de entregas de veículos e automação de documentos",
    featured: true,
    category: "sistemas-corporativos",
    categoryLabel: "Sistema em Produção",
    status: "em-producao",
    statusLabel: "Em uso real",
    confidential: true,
    confidentialityNote:
      "Sistema em uso real em um grupo de concessionárias. Dados internos de filiais, clientes e modelos proprietários de documentos (pasta lojas/) são mantidos privados; a arquitetura e o código-base da plataforma estão abertos no GitHub.",
    summary:
      "Plataforma web usada na rotina de entregas técnicas em um grupo de concessionárias: organiza agendamentos, lê PDFs automaticamente (DANFE e propostas), gera os documentos prontos da entrega e dispara confirmações por WhatsApp, e-mail e Google Forms.",
    plainBenefit:
      "Reúne em um único sistema o controle das entregas do dia e o preenchimento automático da papelada — evitando digitação manual, erros e retrabalho entre setores.",
    problem:
      "A rotina de entregas técnicas envolve controlar horários, chassis, acessórios, pendências financeiras ou de oficina e ainda preencher diversos documentos por veículo — o que, sem automação, consome horas e gera erros manuais.",
    objective:
      "Unificar o acompanhamento das entregas técnicas e a geração automática de documentos em uma plataforma web única, organizada por filial e fácil de usar pela equipe.",
    solution:
      "Sistema completo que lê automaticamente PDFs (DANFE e propostas comerciais), preenche modelos Word/Excel/LibreOffice por loja e gera pacotes .zip ou PDFs prontos para impressão, além de integrar envio com Google Forms, WhatsApp, e-mail e chat interno.",
    features: [
      "Agendamento e controle completo de entregas (horários, chassis, propostas, acessórios, revisões e pendências)",
      "Leitura automática de PDFs (DANFE e propostas comerciais) sem digitação manual",
      "Preenchimento automático de documentos Word, Excel e LibreOffice (.docx, .odt, .ods, .xlsx) com download em .zip ou impressão direta em PDF",
      "Integração automática com Google Forms configurável por filial (envio unitário ou em lote)",
      "Confirmações por WhatsApp e e-mail (SMTP por loja), chat interno e histórico auditável",
      "Gestão multi-loja com perfis de acesso e cadastro flexível de vendedores com migração em 1 clique",
    ],
    confirmedTechnologies: [
      "Python",
      "Flask",
      "Gunicorn",
      "SQLite (WAL)",
      "Tailwind CSS",
      "Alpine.js",
      "HTMX",
      "pdfplumber",
      "LibreOffice Headless",
      "Redis",
    ],
    technologyNote:
      "Plataforma web em Python/Flask com leitura de PDFs (pdfplumber), conversão via LibreOffice Headless, SQLite em modo WAL e suporte opcional a Redis.",
    technicalNotes:
      "Plataforma 100% web stateless e API-First (/api/v1/* com OpenAPI e healthchecks /healthz e /readyz), segurança Zero Trust com revalidação no banco a cada requisição, RBAC em 5 níveis com proteção Anti-IDOR por loja, PBKDF2-SHA256 (260 mil iterações), CSRF, rate limiting e suíte de testes automatizados (unittest).",
    repoUrl: "https://github.com/isarloiola/autodocs_ultimate",
    liveUrl: null,
    apiDocsUrl: null,
    currentState:
      "Sistema em uso real no ambiente corporativo, com código-base e suíte de testes mantidos no GitHub (sem dados internos de clientes ou filiais).",
    screenshot: {
      src: null,
      alt: "Esquema visual do fluxo completo do AutoDocs Ultimate — Sistema de Entregas Técnicas",
      caption:
        "Visão ilustrativa do fluxo completo: entrada de agendamentos e PDFs, geração automática de documentos e confirmações — telas internas privadas omitidas por confidencialidade.",
      isConceptualFallback: true,
      schematicVariant: "autodocs",
    },
    demo: {
      url: "https://github.com/isarloiola/autodocs_ultimate",
      label: "Ver código no GitHub",
      note: "Código-base e documentação técnica públicos no GitHub (sem dados internos de clientes ou filiais). Também posso apresentar o funcionamento em conversa.",
    },
  },
  {
    slug: "hokage22b",
    title: "Hokage22B",
    subtitle: "Plataforma digital de conhecimento, e-books, perfis verificados e API aberta",
    category: "ecossistema-digital",
    categoryLabel: "Plataforma Digital",
    status: "em-producao",
    statusLabel: "No ar",
    summary:
      "Projeto digital criado do zero reunindo publicações práticas sobre Inteligência Artificial e Web3, página de perfil verificado (Passaporte) e ferramentas abertas para outros desenvolvedores.",
    plainBenefit:
      "Reúne conteúdos educativos, vitrine digital e uma infraestrutura aberta que já funciona no ar com custo zero de servidor.",
    problem:
      "Muitas pessoas têm dificuldade para entender na prática temas novos como Inteligência Artificial e Web3/Pi Network sem cair em conteúdos confusos ou inseguros.",
    objective:
      "Criar um portal claro com materiais educativos acessíveis, perfil digital verificável e ferramentas prontas para quem quer integrar recursos sem precisar montar um servidor do zero.",
    solution:
      "Portal publicado online com sistema de Passaporte do Pioneiro, catálogo de materiais (como o guia IA na Prática) e área /construir com API pública e componentes prontos.",
    features: [
      "Página de Passaporte digital com perfil, redes e materiais públicos",
      "Publicações e guias práticos sobre IA e ecossistema Pi Network",
      "Validador de segurança para endereços digitais e cotação em tempo real",
      "Área /construir permitindo integrar o Passaporte em outros sites",
    ],
    confirmedTechnologies: [
      "JavaScript",
      "HTML5",
      "CSS3",
      "Supabase",
      "GitHub Pages",
      "REST API",
      "Web3",
      "Pi Network",
    ],
    technologyNote:
      "Opera em produção com GitHub Pages + Supabase Edge Functions, oferecendo API aberta (CORS *) e mini-SDK leve.",
    technicalNotes:
      "Arquitetura de custo zero (GitHub Pages + Supabase Edge Functions), API pública com cache de borda em /construir, SDK de ~3KB sem dependências e Starter Kit open source.",
    repoUrl: "https://github.com/isarloiola/hokage22b",
    liveUrl: "https://hokage22b.com",
    apiDocsUrl: "https://hokage22b.com/construir",
    currentState:
      "No ar e em evolução contínua — inclusive a seção Hokage22B deste portfólio consome os dados públicos dela ao vivo.",
    screenshot: {
      src: null,
      alt: "Esquema visual da plataforma Hokage22B",
      caption:
        "Estrutura da plataforma conectando conteúdos educativos, Passaporte digital e API aberta em hokage22b.com/construir.",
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
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProject(): ProjectItem {
  return projects.find((project) => project.featured) ?? projects[0]!;
}
