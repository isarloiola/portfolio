export type ProjectStatus =
  | "em-producao"
  | "em-desenvolvimento"
  | "em-evolucao";

export type ProjectCategory =
  | "sistemas-corporativos"
  | "gestao-operacional"
  | "ecossistema-web3"
  | "automacao-documental";

export type SchematicVariant =
  | "entregas"
  | "marcenaria"
  | "hokage"
  | "autodocs";

export interface ProjectScreenshot {
  src: string | null;
  alt: string;
  caption: string;
  isConceptualFallback: boolean;
  schematicVariant: SchematicVariant;
}

export interface ProjectDemo {
  url: string | null;
  label: string;
  note: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  category: ProjectCategory;
  categoryLabel: string;
  status: ProjectStatus;
  statusLabel: string;
  confidential?: boolean;
  confidentialityNote?: string;
  summary: string;
  problem: string;
  objective: string;
  solution: string;
  features: string[];
  confirmedTechnologies: string[];
  technologyNote: string;
  currentState: string;
  screenshot: ProjectScreenshot;
  demo: ProjectDemo;
}

export interface NavSectionItem {
  id: string;
  index: string;
  label: string;
  href: string;
}

export type TimelineKind = "profissional" | "academico" | "projetos";

export interface TimelineEntry {
  id: string;
  kind: TimelineKind;
  kindLabel: string;
  periodLabel: string;
  title: string;
  context: string;
  summary: string;
  highlights: string[];
}

export type LabIconName =
  | "cpu"
  | "workflow"
  | "blocks"
  | "server"
  | "bot";

export interface LabTrack {
  id: string;
  area: string;
  title: string;
  status: string;
  focus: string;
  description: string;
  explorations: string[];
  iconName: LabIconName;
}

export type ServiceIconName =
  | "code"
  | "workflow"
  | "building"
  | "globe"
  | "plug";

export type ContactSubjectKey =
  | "oportunidade-profissional"
  | "sistema-personalizado"
  | "automacao-processos"
  | "sistema-interno"
  | "site-institucional"
  | "integracao-sistemas"
  | "demonstracao-projeto"
  | "outro";

export interface ServiceOffering {
  id: string;
  title: string;
  scopeStatus: string;
  summary: string;
  deliverables: string[];
  subjectKey: ContactSubjectKey;
  iconName: ServiceIconName;
}

export type ContactChannelId = "email" | "linkedin" | "github" | "whatsapp";

export interface ContactChannel {
  id: ContactChannelId;
  label: string;
  displayValue: string | null;
  href: string | null;
  configured: boolean;
  helperText: string;
}

export interface EngineeringPrinciple {
  id: string;
  title: string;
  description: string;
}

export interface ProfileData {
  name: string;
  monogram: string;
  role: string;
  positioning: string;
  heroDescription: string;
  availabilityBanner: string;
  futureDomain: string;
  about: {
    lead: string;
    paragraphs: string[];
    facts: Array<{ label: string; value: string }>;
    interests: string[];
    principles: EngineeringPrinciple[];
  };
}
