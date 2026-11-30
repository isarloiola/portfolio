import type { LabTrack } from "@/types/portfolio";

export const labTracks: LabTrack[] = [
  {
    id: "ia",
    area: "Inteligência Artificial",
    title: "IA aplicada para economizar tempo real",
    status: "Em uso prático",
    focus: "Assistentes e leitura automática de informações",
    description:
      "Testo formas práticas de usar Inteligência Artificial para resumir informações, organizar documentos e ajudar pessoas comuns e empresas no dia a dia — inclusive compartilhando guias práticos sobre o tema.",
    explorations: [
      "Extração automática de dados de arquivos e textos",
      "Prompts claros para tarefas do dia a dia (guia IA na Prática)",
      "Uso responsável da IA como apoio ao trabalho humano",
    ],
    iconName: "cpu",
  },
  {
    id: "automacao",
    area: "Automação",
    title: "Menos cliques e menos digitação manual",
    status: "Foco principal",
    focus: "Rotinas automáticas para documentos e processos",
    description:
      "Criação de fluxos que lêem informações de um lugar, validam e já entregam o documento ou cadastro pronto do outro lado.",
    explorations: [
      "Leitura inteligente de PDFs e geração de documentos (AutoDocs Ultimate)",
      "Padronização de informações entre setores da empresa",
      "Alertas automáticos para evitar atrasos e esquecimentos",
    ],
    iconName: "workflow",
  },
  {
    id: "web3",
    area: "Web3 & Ecossistemas",
    title: "Plataformas digitais e Pi Network",
    status: "No ar (Hokage22B)",
    focus: "Conteúdo educativo e ferramentas acessíveis",
    description:
      "Exploração prática de tecnologias descentralizadas com linguagem simples, criando pontes entre o mundo digital e negócios comuns.",
    explorations: [
      "Portal educativo e Passaporte Digital no Hokage22B",
      "Validação segura de carteiras e integrações via API aberta",
      "Experiência simples para quem não domina termos técnicos",
    ],
    iconName: "blocks",
  },
  {
    id: "infraestrutura",
    area: "Infraestrutura & Ferramentas",
    title: "Sistemas leves que custam pouco para manter",
    status: "Aplicado",
    focus: "Performance, publicação gratuita e estabilidade",
    description:
      "Estudo contínuo para manter sites e sistemas rápidos, seguros e com baixo custo operacional usando soluções modernas em nuvem e Linux.",
    explorations: [
      "Publicação automatizada e gratuita (GitHub Pages + Actions)",
      "Monitoramento simples de sistemas internos (CPD Core)",
      "Organização de ambientes para evitar quedas e lentidão",
    ],
    iconName: "server",
  },
  {
    id: "robotica",
    area: "Robótica e Tecnologia",
    title: "Conexão entre software e dispositivos",
    status: "Exploração",
    focus: "Automação física e sensores",
    description:
      "Interesse em conectar programação a sensores, automação física e tecnologia aplicada fora da tela do computador.",
    explorations: [
      "Leitura de eventos e dispositivos conectados",
      "Ideias de automação para ambientes de trabalho",
      "Integração entre hardware simples e painéis web",
    ],
    iconName: "bot",
  },
];
