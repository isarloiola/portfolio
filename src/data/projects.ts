import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    slug: "entregas-tecnicas",
    title: "Sistema de Entregas Técnicas",
    subtitle: "Ferramenta usada no dia a dia por entregadores técnicos em grupo de concessionárias",
    featured: true,
    category: "sistemas-corporativos",
    categoryLabel: "Para Empresas",
    status: "em-producao",
    statusLabel: "Em uso real",
    confidential: true,
    confidentialityNote:
      "Sistema em uso dentro de operação corporativa. Dados internos, nomes de clientes e código proprietário são preservados por confidencialidade.",
    summary:
      "Aplicação feita para organizar a rotina de quem realiza entregas técnicas de veículos em um grupo de concessionárias, substituindo controles soltos por um fluxo simples no celular e no computador.",
    plainBenefit:
      "Ajuda a equipe de campo a acompanhar cada entrega passo a passo, sem perder informações entre setores.",
    problem:
      "Acompanhar entregas técnicas entre diferentes equipes envolve horários, conferências e etapas que, sem um sistema dedicado, dependem de mensagens soltas e controles manuais.",
    objective:
      "Dar aos entregadores técnicos e à operação uma ferramenta direta para registrar e acompanhar cada etapa da entrega com clareza.",
    solution:
      "Construção de uma aplicação web focada em agilidade e facilidade de uso para quem está na linha de frente da entrega, mantendo tudo organizado em um só lugar.",
    features: [
      "Acompanhamento organizado das entregas do dia",
      "Registro claro de cada etapa e conferência da entrega técnica",
      "Interface direta pensada para uso rápido no ambiente de trabalho",
      "Estrutura adaptada à rotina de grupo de concessionárias",
    ],
    confirmedTechnologies: [],
    technologyNote:
      "Por ser um sistema corporativo em uso privado, detalhes internos de tecnologia e telas reais podem ser apresentados em conversa reservada.",
    technicalNotes:
      "Sistema privado utilizado em ambiente corporativo real, com foco em fluxo operacional de campo e proteção de dados internos.",
    repoUrl: null,
    liveUrl: null,
    apiDocsUrl: null,
    currentState:
      "Em operação ativa com usuários reais no dia a dia, recebendo ajustes conforme a necessidade da equipe.",
    screenshot: {
      src: null,
      alt: "Esquema visual simplificado do funcionamento do Sistema de Entregas Técnicas",
      caption:
        "Visão ilustrativa de como o sistema organiza o fluxo — capturas reais não são exibidas para proteger dados da empresa.",
      isConceptualFallback: true,
      schematicVariant: "entregas",
    },
    demo: {
      url: null,
      label: "Conversar sobre este projeto",
      note: "Como é um sistema privado da empresa, posso explicar o funcionamento e a arquitetura em uma conversa.",
    },
  },
  {
    slug: "autodocs-ultimate",
    title: "AutoDocs Ultimate",
    subtitle: "Automação que lê PDFs e gera documentos prontos sem digitação manual",
    category: "automacao-documental",
    categoryLabel: "Automação",
    status: "em-evolucao",
    statusLabel: "Projeto ativo",
    summary:
      "Sistema de automação de documentos que extrai informações direto de arquivos PDF (como notas fiscais e propostas) e preenche automaticamente arquivos prontos para uso.",
    plainBenefit:
      "Elimina o trabalho repetitivo de copiar dados de PDFs na mão para montar contratos, planilhas e termos.",
    problem:
      "Equipes administrativas perdem muito tempo copiando dados de PDFs (como notas fiscais e propostas) para preencher documentos em Word, planilhas e formulários, correndo risco de erros de digitação.",
    objective:
      "Automatizar a leitura dos dados e a criação dos pacotes de documentos, garantindo padronização e agilidade no atendimento.",
    solution:
      "Plataforma web com extração automática de PDFs, organização de agendamentos/entregas e geração automática de documentos preenchidos (.docx, .odt, .xlsx e .pdf).",
    features: [
      "Leitura automática de dados a partir de arquivos PDF",
      "Geração automática de documentos e pacotes em .zip ou .pdf",
      "Controle organizado de etapas, pendências e horários",
      "Controle de acesso por perfil de usuário na plataforma",
    ],
    confirmedTechnologies: ["Python", "Flask", "SQLite", "Gunicorn", "pdfplumber"],
    technologyNote:
      "Construído em Python com Flask e banco SQLite em modo otimizado, pronto para rodar em servidores Linux.",
    technicalNotes:
      "Arquitetura web stateless e API-first preparada para Linux, com extração inteligente de PDFs via pdfplumber, controle de acesso (RBAC) e geração automatizada de documentos.",
    repoUrl: "https://github.com/isarloiola/autodocs_ultimate",
    liveUrl: null,
    apiDocsUrl: null,
    currentState:
      "Repositório ativo no GitHub com núcleo de leitura de PDFs e geração documental estruturado.",
    screenshot: {
      src: null,
      alt: "Esquema visual do funcionamento do AutoDocs Ultimate",
      caption:
        "Representação de como um documento entra em PDF, tem seus dados lidos automaticamente e sai pronto e padronizado.",
      isConceptualFallback: true,
      schematicVariant: "autodocs",
    },
    demo: {
      url: "https://github.com/isarloiola/autodocs_ultimate",
      label: "Ver projeto no GitHub",
      note: "Código e documentação técnica disponíveis publicamente no repositório do projeto.",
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
