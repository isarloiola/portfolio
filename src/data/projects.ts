import type { ProjectItem } from "@/types/portfolio";

export const projects: ProjectItem[] = [
  {
    slug: "entregas-tecnicas",
    title: "Sistema de Entregas Técnicas",
    subtitle: "Apoio operacional para entregadores técnicos em grupo de concessionárias",
    featured: true,
    category: "sistemas-corporativos",
    categoryLabel: "Sistemas Corporativos",
    status: "em-producao",
    statusLabel: "Em uso real",
    confidential: true,
    confidentialityNote:
      "Projeto corporativo em operação com usuários reais. Informações internas, dados de clientes, nomes comerciais e código-fonte proprietário são mantidos sob confidencialidade.",
    summary:
      "Aplicação concebida para apoiar o trabalho diário de entregadores técnicos em um grupo de concessionárias, organizando rotinas e etapas de entrega em campo.",
    problem:
      "Rotinas de entrega técnica em múltiplas operações envolvem etapas sequenciais, conferências e comunicação entre equipes que, sem apoio digital dedicado, ficam sujeitas a controles dispersos e ruído operacional.",
    objective:
      "Estruturar uma ferramenta prática e centralizada para apoiar os entregadores técnicos no acompanhamento das entregas, conferências e registro organizado das etapas do atendimento.",
    solution:
      "Desenvolvimento de uma aplicação web orientada ao fluxo real da equipe de entregas técnicas, priorizando clareza de interface, agilidade no preenchimento em campo e organização das rotinas sem expor complexidade desnecessária ao operador.",
    features: [
      "Fluxo estruturado para apoio à rotina dos entregadores técnicos",
      "Registro organizado das etapas da entrega técnica",
      "Interface direta pensada para uso ágil no ambiente de operação",
      "Estrutura preparada para atendimento em grupo de concessionárias",
    ],
    confirmedTechnologies: [],
    technologyNote:
      "Detalhes internos de stack, integrações e infraestrutura são reservados por confidencialidade e podem ser apresentados em conversa técnica controlada.",
    currentState:
      "Aplicação ativa com usuários reais em ambiente corporativo, passando por acompanhamento e melhorias contínuas conforme as demandas da operação.",
    screenshot: {
      src: null,
      alt: "Diagrama conceitual da arquitetura operacional do Sistema de Entregas Técnicas",
      caption:
        "Diagrama conceitual de fluxo operacional — capturas reais da interface foram omitidas para preservar dados internos e de clientes.",
      isConceptualFallback: true,
      schematicVariant: "entregas",
    },
    demo: {
      url: null,
      label: "Solicitar apresentação controlada",
      note: "Ambiente privado de uso interno. Disponível para demonstração contextual em entrevistas ou reuniões técnicas sem exposição de dados sensíveis.",
    },
  },
  {
    slug: "marcenaria-pro",
    title: "Marcenaria Pro",
    subtitle: "Sistema de gestão para marcenaria com foco em clientes, orçamentos e produção",
    category: "gestao-operacional",
    categoryLabel: "Gestão Operacional",
    status: "em-desenvolvimento",
    statusLabel: "Em desenvolvimento",
    summary:
      "Sistema voltado à organização completa da rotina de marcenarias, conectando atendimento ao cliente, elaboração de orçamentos e acompanhamento de etapas produtivas.",
    problem:
      "Oficinas e marcenarias frequentemente gerenciam pedidos personalizados entre planilhas, mensagens soltas e anotações físicas, dificultando saber o status real de cada orçamento e etapa na produção.",
    objective:
      "Centralizar em um único sistema o cadastro de clientes, a composição e acompanhamento de orçamentos e a visibilidade clara das etapas de produção.",
    solution:
      "Arquitetura modular organizada em torno do ciclo completo do pedido na marcenaria — da entrada do cliente e levantamento de orçamento até o acompanhamento das fases de execução.",
    features: [
      "Gerenciamento centralizado de clientes e histórico de demandas",
      "Estruturação e acompanhamento de orçamentos",
      "Controle visual das etapas de produção por projeto",
      "Organização do fluxo operacional do atendimento à entrega",
    ],
    confirmedTechnologies: [],
    technologyNote:
      "As camadas técnicas definitivas estão sendo consolidadas e serão documentadas aqui após validação final do produto.",
    currentState:
      "Projeto em desenvolvimento ativo com modelagem dos módulos principais de clientes, orçamentos e controle de produção.",
    screenshot: {
      src: null,
      alt: "Esquema conceitual dos módulos do sistema Marcenaria Pro",
      caption:
        "Esquema conceitual dos módulos de gestão — capturas visuais reais serão adicionadas em public/projects/ conforme a evolução das telas.",
      isConceptualFallback: true,
      schematicVariant: "marcenaria",
    },
    demo: {
      url: null,
      label: "Solicitar prévia do projeto",
      note: "Prévia funcional em preparação. Entre em contato caso queira conhecer o desenho dos fluxos e módulos.",
    },
  },
  {
    slug: "hokage22b",
    title: "Hokage22b",
    subtitle: "Ecossistema digital com Web3, Pi Network, tokenização de empresas e produtos digitais",
    category: "ecossistema-web3",
    categoryLabel: "Ecossistema Web3",
    status: "em-evolucao",
    statusLabel: "Em evolução",
    summary:
      "Projeto de ecossistema digital que explora a integração entre Web3, Pi Network, modelos de tokenização empresarial e oferta de produtos digitais.",
    problem:
      "A aproximação entre negócios tradicionais, produtos digitais e infraestrutura Web3 exige pontes compreensíveis, arquitetura bem definida e casos de uso que vão além de especulação técnica.",
    objective:
      "Construir a base conceitual e técnica de um ecossistema digital integrando Web3 e Pi Network para viabilizar produtos digitais e modelos de tokenização de empresas.",
    solution:
      "Estruturação do ecossistema em pilares independentes — identidade digital, camada de produtos, modelos de tokenização e conexão com a rede Pi Network — permitindo evolução modular.",
    features: [
      "Concepção de ecossistema voltado a produtos digitais",
      "Exploração de integração com Web3 e Pi Network",
      "Modelagem conceitual para tokenização de empresas",
      "Arquitetura preparada para expansão gradual de módulos",
    ],
    confirmedTechnologies: ["Web3", "Pi Network"],
    technologyNote:
      "Frentes tecnológicas confirmadas do ecossistema; demais componentes de aplicação e contrato serão listados após consolidação.",
    currentState:
      "Ecossistema em evolução contínua, combinando pesquisa aplicada em Web3, experimentação com Pi Network e definição de produtos digitais.",
    screenshot: {
      src: null,
      alt: "Diagrama conceitual da arquitetura do ecossistema Hokage22b",
      caption:
        "Diagrama conceitual do ecossistema digital — ilustra os pilares previstos de Web3, Pi Network, tokenização e produtos digitais.",
      isConceptualFallback: true,
      schematicVariant: "hokage",
    },
    demo: {
      url: null,
      label: "Conversar sobre o ecossistema",
      note: "Projeto em evolução. Disponível para troca técnica sobre arquitetura e visão do ecossistema.",
    },
  },
  {
    slug: "autodocs-ultimate",
    title: "AutoDocs Ultimate",
    subtitle: "Sistema de automação e processamento de documentos",
    category: "automacao-documental",
    categoryLabel: "Automação Documental",
    status: "em-evolucao",
    statusLabel: "Em evolução",
    summary:
      "Sistema dedicado à automação e ao processamento estruturado de documentos para reduzir tarefas manuais repetitivas e padronizar fluxos documentais.",
    problem:
      "Rotinas administrativas e operacionais consomem horas com conferência, organização, preenchimento e tratamento manual de documentos em múltiplos formatos.",
    objective:
      "Automatizar etapas de entrada, tratamento e saída documental com previsibilidade, menor margem de erro humano e ganho de agilidade no fluxo.",
    solution:
      "Desenvolvimento de um pipeline orientado à automação documental, estruturando o processamento em etapas claras de leitura, tratamento, validação e geração organizada.",
    features: [
      "Automação de rotinas repetitivas envolvendo documentos",
      "Processamento estruturado em etapas bem definidas",
      "Padronização de organização e geração documental",
      "Base pensada para integração com outros fluxos de trabalho",
    ],
    confirmedTechnologies: [],
    technologyNote:
      "Stack técnica em consolidação conforme avanço das rotinas de processamento e validação.",
    currentState:
      "Sistema em evolução com foco no refinamento do fluxo de automação e confiabilidade do processamento de documentos.",
    screenshot: {
      src: null,
      alt: "Fluxo conceitual de processamento do AutoDocs Ultimate",
      caption:
        "Fluxo conceitual do pipeline de documentos — capturas de interface serão publicadas após consolidação visual.",
      isConceptualFallback: true,
      schematicVariant: "autodocs",
    },
    demo: {
      url: null,
      label: "Consultar detalhes do fluxo",
      note: "Demonstração técnica disponível sob solicitação para casos de automação documental.",
    },
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProject(): ProjectItem {
  return projects.find((project) => project.featured) ?? projects[0]!;
}
