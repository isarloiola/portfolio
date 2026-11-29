import type { TimelineEntry } from "@/types/portfolio";

/**
 * Linha do tempo profissional, acadêmica e de projetos.
 * Datas exatas, nomes de instituições e empresas podem ser adicionados
 * diretamente pelo proprietário após confirmação.
 */
export const timelineEntries: TimelineEntry[] = [
  {
    id: "formacao-ads",
    kind: "academico",
    kindLabel: "Acadêmico",
    periodLabel: "Formação Superior",
    title: "Análise e Desenvolvimento de Sistemas",
    context: "Base acadêmica em Engenharia e Desenvolvimento de Software",
    summary:
      "Formação voltada à modelagem de sistemas, lógica de programação, engenharia de software, bancos de dados e arquitetura de aplicações.",
    highlights: [
      "Fundamentos de análise de requisitos e modelagem de dados",
      "Desenvolvimento estruturado e boas práticas de software",
      "Visão sistêmica para resolução de problemas organizacionais",
    ],
  },
  {
    id: "atuacao-ti-dev",
    kind: "profissional",
    kindLabel: "Profissional",
    periodLabel: "Atuação Prática",
    title: "Experiência prática em TI e Desenvolvimento",
    context: "Suporte operacional, tecnologia aplicada e construção de sistemas",
    summary:
      "Vivência prática conectando infraestrutura de TI, compreensão de rotinas operacionais e desenvolvimento de aplicações focadas em resolver gargalos reais.",
    highlights: [
      "Contato direto com usuários e demandas reais de operação",
      "Mapeamento de processos manuais com potencial de digitalização",
      "Entrega de soluções pragmáticas orientadas à usabilidade",
    ],
  },
  {
    id: "entregas-tecnicas-prod",
    kind: "profissional",
    kindLabel: "Profissional",
    periodLabel: "Em Uso Real",
    title: "Sistema de Entregas Técnicas",
    context: "Grupo de concessionárias · Aplicação em operação",
    summary:
      "Concepção e desenvolvimento de aplicação utilizada por entregadores técnicos reais para apoiar e organizar a rotina de entregas técnicas.",
    highlights: [
      "Adoção por usuários reais no fluxo diário de trabalho",
      "Evolução orientada por necessidades reais de campo",
      "Preservação rigorosa de confidencialidade corporativa",
    ],
  },
  {
    id: "projetos-e-lab",
    kind: "projetos",
    kindLabel: "Projetos & Pesquisa",
    periodLabel: "Construção Contínua",
    title: "Sistemas Autorais, Automação e Laboratório",
    context: "Marcenaria Pro · AutoDocs Ultimate · Hokage22b · Lab",
    summary:
      "Expansão contínua de portfólio técnico com sistemas de gestão operacional, automação documental, ecossistema Web3/Pi Network e estudos aplicados em IA e infraestrutura.",
    highlights: [
      "Sistemas de gestão e produtividade para operações reais",
      "Automação e processamento inteligente de documentos",
      "Pesquisa prática em IA, Web3, infraestrutura e robótica",
    ],
  },
];
