import type { TimelineEntry } from "@/types/portfolio";

export const timelineEntries: TimelineEntry[] = [
  {
    id: "formacao-ads",
    kind: "academico",
    kindLabel: "Formação",
    periodLabel: "Em andamento",
    title: "Análise e Desenvolvimento de Sistemas",
    context: "Ensino Superior · Rio de Janeiro, RJ",
    summary:
      "Graduação voltada à criação de sistemas, organização de bancos de dados, lógica de programação e boas práticas para construir softwares confiáveis.",
    highlights: [
      "Base sólida para transformar problemas reais em sistemas bem estruturados",
      "Estudos aplicados em programação, dados e engenharia de software",
      "Conciliação entre formação acadêmica e atuação prática no mercado",
    ],
  },
  {
    id: "atuacao-ti-dev",
    kind: "profissional",
    kindLabel: "Experiência",
    periodLabel: "Atuação prática",
    title: "Experiência prática em TI e Desenvolvimento",
    context: "Suporte operacional e criação de ferramentas internas",
    summary:
      "Vivência diária com equipes e rotinas reais de empresa — entendendo onde as pessoas perdem tempo e criando soluções simples para resolver.",
    highlights: [
      "Contato próximo com quem usa os sistemas todos os dias",
      "Transformação de controles manuais e planilhas em sistemas organizados",
      "Foco em ferramentas leves, rápidas e fáceis de adotar pela equipe",
    ],
  },
  {
    id: "autodocs-entregas",
    kind: "profissional",
    kindLabel: "Sistema em produção",
    periodLabel: "Em uso real",
    title: "AutoDocs Ultimate — Sistema de Entregas Técnicas",
    context: "Grupo de concessionárias · Plataforma completa em operação",
    summary:
      "Plataforma completa desenvolvida para a rotina de entregas técnicas de veículos: agendamento, leitura automática de PDFs, geração de documentos por filial e confirmações multicanal.",
    highlights: [
      "Utilizado por usuários reais no fluxo diário das entregas",
      "Automação completa de documentos (.docx, .odt, .xlsx e .pdf) e Google Forms",
      "Arquitetura multi-loja com segurança de acesso e proteção de dados internos",
    ],
  },
  {
    id: "projetos-autorais",
    kind: "projetos",
    kindLabel: "Criações próprias",
    periodLabel: "Construção contínua",
    title: "Hokage22B e CPD Core",
    context: "Plataforma digital no ar e ferramentas internas em código aberto",
    summary:
      "Projetos autorais que combinam uma plataforma digital própria publicada online (com guias de IA e API aberta) e um painel corporativo leve para equipes de TI.",
    highlights: [
      "Hokage22B: portal publicado, e-books práticos e API aberta (/construir)",
      "CPD Core: painel leve para equipes com status de sistemas, CEP/CNPJ e avisos",
      "Soluções mantidas com documentação clara e foco em utilidade real",
    ],
  },
];
