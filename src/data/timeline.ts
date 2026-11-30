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
      "Plataforma completa desenvolvida para a rotina de entregas técnicas de veículos: agendamento via painel web ou chatbot, leitura automática de PDFs e XMLs de NF-e, geração de documentos e confirmações multicanal.",
    highlights: [
      "Agendamento pelo painel web e via Chatbot guiado",
      "Leitura automática de XML (NF-e) e PDFs com geração de pacotes .docx/.xlsx/.pdf",
      "Integração multi-loja com Google Forms, WhatsApp e e-mail",
    ],
  },
  {
    id: "projetos-autorais",
    kind: "projetos",
    kindLabel: "Criações próprias",
    periodLabel: "Construção contínua",
    title: "Hokage22B, CPD Core e Estudos Front-end",
    context: "Plataforma digital, bot no Telegram, painel interno e landing pages",
    summary:
      "Projetos autorais que combinam plataforma digital publicada online (com guias de IA, Bot do Telegram via Edge Functions e API aberta), painel corporativo leve e estudos de interface comercial.",
    highlights: [
      "Hokage22B: portal no ar, Bot do Telegram (Edge Functions) e API v2 (/construir)",
      "CPD Core: painel leve para equipes com status de sistemas, CEP/CNPJ e avisos",
      "Orion Vision: conceito de landing page comercial com narrativa visual de produto",
    ],
  },
];
