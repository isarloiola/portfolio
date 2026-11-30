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
    id: "entregas-tecnicas-prod",
    kind: "profissional",
    kindLabel: "Projeto em uso",
    periodLabel: "Em operação",
    title: "Sistema de Entregas Técnicas",
    context: "Grupo de concessionárias · Usuários reais",
    summary:
      "Desenvolvimento de aplicação usada na rotina diária de entregadores técnicos para acompanhar etapas e organizar entregas em campo.",
    highlights: [
      "Sistema validado por pessoas reais trabalhando em campo",
      "Melhorias contínuas guiadas pelo retorno de quem opera",
      "Cuidado rigoroso com privacidade e confidencialidade corporativa",
    ],
  },
  {
    id: "projetos-autorais",
    kind: "projetos",
    kindLabel: "Criações próprias",
    periodLabel: "Construção contínua",
    title: "AutoDocs Ultimate, CPD Core e Hokage22B",
    context: "Automação documental, ferramentas internas e plataforma digital",
    summary:
      "Projetos autorais que combinam automação de PDFs, painéis internos sem peso e uma plataforma digital própria no ar com API aberta e guias práticos.",
    highlights: [
      "AutoDocs Ultimate: leitura de PDFs e geração automática de documentos",
      "CPD Core: painel leve para equipes com busca de CEP/CNPJ e avisos",
      "Hokage22B: portal publicado, e-books práticos e API aberta (/construir)",
    ],
  },
];
