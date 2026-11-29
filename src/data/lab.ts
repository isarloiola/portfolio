import type { LabTrack } from "@/types/portfolio";

export const labTracks: LabTrack[] = [
  {
    id: "ia",
    area: "Inteligência Artificial",
    title: "Fluxos assistidos e extração inteligente",
    status: "Pesquisa aplicada",
    focus: "Apoio à decisão, classificação e automação contextual",
    description:
      "Exploração de modelos de linguagem, estruturação de prompts confiáveis e integração de IA em pipelines práticos de negócio sem perder previsibilidade.",
    explorations: [
      "Extração estruturada de informações em documentos",
      "Assistentes operacionais com escopo controlado",
      "Avaliação de confiabilidade e fallback determinístico",
    ],
    iconName: "cpu",
  },
  {
    id: "automacao",
    area: "Automação",
    title: "Orquestração de processos e documentos",
    status: "Exploração ativa",
    focus: "Redução de trabalho repetitivo com rastreabilidade",
    description:
      "Desenho de rotinas automatizadas para tratamento de arquivos, validação de regras e conexão entre etapas operacionais.",
    explorations: [
      "Pipelines de processamento documental (AutoDocs Ultimate)",
      "Padronização de entradas e saídas entre setores",
      "Tratamento resiliente de exceções e logs claros",
    ],
    iconName: "workflow",
  },
  {
    id: "web3",
    area: "Web3",
    title: "Ecossistemas digitais e Pi Network",
    status: "Estudo e arquitetura",
    focus: "Tokenização aplicada e produtos digitais",
    description:
      "Investigação de modelos de ecossistema descentralizado, integração com Pi Network e arquitetura de valor para empresas e produtos digitais.",
    explorations: [
      "Arquitetura conceitual do ecossistema Hokage22b",
      "Modelos de tokenização voltados a negócios reais",
      "Experiência de usuário acessível em fluxos Web3",
    ],
    iconName: "blocks",
  },
  {
    id: "infraestrutura",
    area: "Infraestrutura",
    title: "Ambiente, deploy e confiabilidade",
    status: "Laboratório técnico",
    focus: "Arquitetura enxuta, publicação estática e observabilidade",
    description:
      "Estudos práticos sobre pipelines de entrega contínua, hospedagem estática eficiente, configuração de DNS/domínios e organização de ambientes.",
    explorations: [
      "Automação de build e deploy com GitHub Actions",
      "Hardening básico de formulários e superfícies públicas",
      "Estratégias de baixo custo operacional para MVPs",
    ],
    iconName: "server",
  },
  {
    id: "robotica",
    area: "Robótica e Tecnologia",
    title: "Hardware, sensores e sistemas embarcados",
    status: "Prospecção tecnológica",
    focus: "Ponte entre software e mundo físico",
    description:
      "Interesse técnico na convergência entre programação, automação física, telemetria simples e soluções tecnológicas aplicadas fora da tela.",
    explorations: [
      "Leitura e interpretação de eventos do mundo físico",
      "Conceitos de automação e controle embarcado",
      "Integração entre dispositivos e painéis web",
    ],
    iconName: "bot",
  },
];
