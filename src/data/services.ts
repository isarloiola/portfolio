import type { ServiceOffering } from "@/types/portfolio";

export const serviceOfferings: ServiceOffering[] = [
  {
    id: "sistemas-personalizados",
    title: "Desenvolvimento de sistemas personalizados",
    scopeStatus: "Sob avaliação de escopo",
    summary:
      "Aplicações desenhadas em torno da regra de negócio específica da sua operação, evitando adaptações forçadas em planilhas ou ferramentas genéricas.",
    deliverables: [
      "Levantamento de requisitos e modelagem do fluxo real",
      "Interface clara para uso diário pela equipe",
      "Arquitetura modular preparada para evoluir",
    ],
    subjectKey: "sistema-personalizado",
    iconName: "code",
  },
  {
    id: "automacao-processos",
    title: "Automação de processos",
    scopeStatus: "Sob avaliação de escopo",
    summary:
      "Mapeamento e automação de rotinas repetitivas, conferências operacionais e tratamento estruturado de documentos.",
    deliverables: [
      "Identificação de gargalos manuais no fluxo",
      "Padronização de entradas, validações e saídas",
      "Redução de retrabalho com foco em confiabilidade",
    ],
    subjectKey: "automacao-processos",
    iconName: "workflow",
  },
  {
    id: "sistemas-internos",
    title: "Sistemas internos empresariais",
    scopeStatus: "Sob avaliação de escopo",
    summary:
      "Ferramentas internas para apoiar equipes de campo, atendimento, acompanhamento de etapas produtivas e gestão operacional.",
    deliverables: [
      "Painéis e fluxos orientados à rotina da empresa",
      "Organização de etapas, status e histórico operacional",
      "Atenção à segurança e confidencialidade dos dados",
    ],
    subjectKey: "sistema-interno",
    iconName: "building",
  },
  {
    id: "sites-institucionais",
    title: "Sites institucionais",
    scopeStatus: "Sob avaliação de escopo",
    summary:
      "Presença digital rápida, responsiva e bem estruturada para empresas e profissionais, com foco em clareza, acessibilidade e SEO técnico.",
    deliverables: [
      "Design responsivo mobile-first e identidade alinhada",
      "SEO técnico, metadados Open Graph e performance",
      "Hospedagem enxuta e manutenção simplificada",
    ],
    subjectKey: "site-institucional",
    iconName: "globe",
  },
  {
    id: "integracao-sistemas",
    title: "Integração de sistemas",
    scopeStatus: "Sob avaliação de escopo",
    summary:
      "Conexão estruturada entre ferramentas e fluxos existentes para eliminar digitação duplicada e manter informações consistentes.",
    deliverables: [
      "Análise técnica de viabilidade entre APIs e arquivos",
      "Fluxos de sincronização com tratamento de erros",
      "Documentação clara dos pontos de integração",
    ],
    subjectKey: "integracao-sistemas",
    iconName: "plug",
  },
];
