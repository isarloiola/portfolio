import type { ProfileData } from "@/types/portfolio";

export const profileData: ProfileData = {
  name: "Isar Loiola",
  monogram: "IL",
  role: "Desenvolvedor de Sistemas e Soluções Tecnológicas",
  location: "Rio de Janeiro, RJ",
  avatarSrc: "/images/isar-avatar.jpg",
  positioning:
    "Não desenvolvo apenas aplicações. Transformo problemas reais em soluções tecnológicas.",
  heroDescription:
    "Crio sistemas, automações e sites que tiram tarefas repetitivas da mão da sua equipe e organizam o dia a dia do negócio — de forma simples, rápida e fácil de usar.",
  availabilityBanner:
    "Disponível para projetos e oportunidades · Rio de Janeiro, RJ",
  futureDomain: "isarloiola.com.br",
  heroHighlights: [
    {
      title: "Sistemas sob medida",
      description:
        "Organiza entregas, atendimentos e rotinas internas sem depender de planilhas soltas ou mensagens perdidas.",
    },
    {
      title: "Automação de documentos",
      description:
        "Lê arquivos PDF e gera documentos prontos automaticamente, economizando tempo e evitando erros de digitação.",
    },
    {
      title: "Sites e plataformas digitais",
      description:
        "Páginas rápidas, profissionais e pensadas para funcionar com clareza tanto no celular quanto no computador.",
    },
  ],
  confirmedStack: [
    {
      group: "Linguagens",
      items: ["Python", "Java", "TypeScript", "JavaScript"],
    },
    {
      group: "Interfaces & Web",
      items: ["React", "Next.js", "HTML5", "CSS3", "Tailwind CSS"],
    },
    {
      group: "Back-end & APIs",
      items: ["Node.js", "Express", "Flask", "REST APIs"],
    },
    {
      group: "Bancos de Dados",
      items: ["PostgreSQL", "MySQL", "SQLite", "Supabase"],
    },
    {
      group: "Infra & Ferramentas",
      items: ["Git", "GitHub", "Docker", "Linux", "Prisma"],
    },
  ],
  about: {
    lead: "Sou do Rio de Janeiro, estudante de Análise e Desenvolvimento de Sistemas, com experiência prática em TI e na criação de ferramentas que resolvem problemas reais de trabalho.",
    paragraphs: [
      "Meu foco é simples: olhar para o que trava o dia a dia de uma equipe ou empresa — papelada, controles manuais, informações espalhadas — e transformar isso em um sistema claro que qualquer pessoa consiga usar.",
      "Conciliando trabalho e faculdade em Análise e Desenvolvimento de Sistemas, ganhei vivência prática tanto no suporte de TI quanto no desenvolvimento completo de aplicações usadas na rotina real de operações.",
      "Além dos projetos para empresas, mantenho estudos e criações próprias nas áreas de Inteligência Artificial prática, automação de tarefas e plataformas digitais abertas.",
    ],
    facts: [
      {
        label: "Base",
        value: "Rio de Janeiro, RJ",
      },
      {
        label: "Formação",
        value: "Análise e Desenvolvimento de Sistemas",
      },
      {
        label: "Experiência",
        value: "TI na prática e criação de sistemas",
      },
      {
        label: "Foco atual",
        value: "Sistemas web, automação e IA aplicada",
      },
    ],
    interests: [
      "Sistemas para Empresas",
      "Automação de Documentos",
      "Inteligência Artificial na Prática",
      "Ferramentas Internas",
      "Plataformas Digitais e Web3",
    ],
    principles: [
      {
        id: "problema-real",
        title: "Simples para quem usa",
        description:
          "De nada adianta um sistema cheio de recursos se a equipe tem dificuldade para operar no dia a dia.",
      },
      {
        id: "clareza-arquitetural",
        title: "Bem estruturado por dentro",
        description:
          "Código organizado e confiável para que o sistema funcione bem hoje e possa crescer sem dor de cabeça.",
      },
      {
        id: "automacao-proposito",
        title: "Menos trabalho repetitivo",
        description:
          "Deixar o computador fazer o serviço repetitivo de conferir, preencher e organizar documentos.",
      },
      {
        id: "evolucao-continua",
        title: "Feito com pé no chão",
        description:
          "Entregas claras, alinhadas com a necessidade real de quem vai utilizar a ferramenta.",
      },
    ],
  },
};
