export type ProjectStatus =
  | "em-producao"
  | "em-desenvolvimento"
  | "em-evolucao";

export type ProjectCategory =
  | "sistemas-corporativos"
  | "automacao-documental"
  | "ecossistema-digital"
  | "ferramentas-internas";

export type SchematicVariant =
  | "entregas"
  | "autodocs"
  | "hokage"
  | "cpd";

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
  plainBenefit: string;
  problem: string;
  objective: string;
  solution: string;
  features: string[];
  confirmedTechnologies: string[];
  technologyNote: string;
  technicalNotes?: string;
  repoUrl?: string | null;
  liveUrl?: string | null;
  apiDocsUrl?: string | null;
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
  | "sistema-personalizado"
  | "automacao-processos"
  | "sistema-interno"
  | "site-institucional"
  | "integracao-sistemas"
  | "oportunidade-profissional"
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

export type ContactChannelId =
  | "whatsapp"
  | "email"
  | "github"
  | "website"
  | "linkedin";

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

export interface HeroHighlight {
  title: string;
  description: string;
}

export interface TechStackGroup {
  group: string;
  items: string[];
}

export interface ProfileData {
  name: string;
  monogram: string;
  role: string;
  location: string;
  avatarSrc: string;
  positioning: string;
  heroDescription: string;
  availabilityBanner: string;
  futureDomain: string;
  heroHighlights: HeroHighlight[];
  confirmedStack: TechStackGroup[];
  about: {
    lead: string;
    paragraphs: string[];
    facts: Array<{ label: string; value: string }>;
    interests: string[];
    principles: EngineeringPrinciple[];
  };
}

export interface HokageSocials {
  youtubeUrl?: string;
  twitterUrl?: string;
  instagramUrl?: string;
}

export interface HokageProduct {
  title: string;
  badge: string | null;
  link: string;
  cta: string;
  imageUrl: string | null;
}

export interface HokagePassportData {
  username: string;
  handle: string;
  profileUrl: string;
  levelName: string;
  bio: string;
  socials: HokageSocials;
  products: HokageProduct[];
  isLiveFromApi: boolean;
}
