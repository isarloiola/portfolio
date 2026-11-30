import type { ServiceOffering } from "@/types/portfolio";

export const serviceOfferings: ServiceOffering[] = [
  {
    id: "sistemas-personalizados",
    title: "Sistemas sob medida para sua empresa",
    scopeStatus: "Sob avaliação",
    summary:
      "Quando planilhas e mensagens já não dão conta, crio um sistema adaptado exatamente à forma como a sua equipe trabalha.",
    deliverables: [
      "Entendimento claro da sua rotina antes de começar",
      "Telas simples para qualquer pessoa usar no celular ou PC",
      "Sistema preparado para crescer junto com o negócio",
    ],
    subjectKey: "sistema-personalizado",
    iconName: "code",
  },
  {
    id: "automacao-processos",
    title: "Automação de tarefas e documentos",
    scopeStatus: "Sob avaliação",
    summary:
      "Reduza erros e horas perdidas com digitação: automatize leitura de PDFs, preenchimento de documentos e conferências repetitivas.",
    deliverables: [
      "Mapeamento das tarefas que mais tomam tempo hoje",
      "Geração automática de arquivos e relatórios padronizados",
      "Mais velocidade com menos chance de erro humano",
    ],
    subjectKey: "automacao-processos",
    iconName: "workflow",
  },
  {
    id: "sistemas-internos",
    title: "Painéis internos para equipes",
    scopeStatus: "Sob avaliação",
    summary:
      "Ferramentas internas para acompanhar entregas, ordens de serviço, atendimentos, avisos ou centralizar links da empresa.",
    deliverables: [
      "Visão clara do que está pendente, em andamento ou concluído",
      "Organização do histórico para evitar perda de informação",
      "Cuidado com privacidade e acesso seguro por perfil",
    ],
    subjectKey: "sistema-interno",
    iconName: "building",
  },
  {
    id: "sites-institucionais",
    title: "Sites profissionais e páginas de apresentação",
    scopeStatus: "Sob avaliação",
    summary:
      "Sites rápidos, bonitos e diretos ao ponto para apresentar sua empresa ou trabalho, preparados para aparecer bem no Google e no celular.",
    deliverables: [
      "Visual moderno sem poluição nem lentidão",
      "Botões diretos para WhatsApp e contato com clientes",
      "Configuração pronta para domínio próprio e baixa manutenção",
    ],
    subjectKey: "site-institucional",
    iconName: "globe",
  },
  {
    id: "integracao-sistemas",
    title: "Integração entre ferramentas",
    scopeStatus: "Sob avaliação",
    summary:
      "Conecte sistemas que hoje não conversam entre si para parar de digitar a mesma informação em dois ou três lugares.",
    deliverables: [
      "Análise simples do que dá para integrar com segurança",
      "Fluxo confiável entre APIs, planilhas e formulários",
      "Acompanhamento claro para evitar falhas silenciosas",
    ],
    subjectKey: "integracao-sistemas",
    iconName: "plug",
  },
];
