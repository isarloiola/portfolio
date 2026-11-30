export type ProjectStatus =
  | "em-producao"
  | "em-desenvolvimento"
  | "em-evolucao";

export type ProjectCategory =
  | "sistemas-corporativos"
  | "ecossistema-digital"
  | "ferramentas-internas"
  | "landing-page";

export type SchematicVariant =
  | "autodocs"
  | "hokage"
  | "cpd"
  | "orion";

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

export type HokageJourneyTier = "hokage" | "construtor" | "pioneiro";
export type HokageCurrencyCode = "PI" | "BRL" | "USD" | "EUR";

export interface HokageSocials {
  youtubeUrl?: string;
  twitterUrl?: string;
  instagramUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  websiteUrl?: string;
  telegramUrl?: string;
  tiktokUrl?: string;
}

export interface HokageProduct {
  title: string;
  badge: string | null;
  pricePi: string | null;
  priceFiat: string | null;
  link: string;
  cta: string;
  imageUrl: string | null;
}

export interface HokagePassportData {
  username: string;
  handle: string;
  profileUrl: string;
  journeyTier: HokageJourneyTier;
  levelName: string;
  isPiVerified: boolean;
  bio: string;
  avatarUrl: string | null;
  walletAddress: string | null;
  socials: HokageSocials;
  products: HokageProduct[];
  isLiveFromApi: boolean;
  latencyMs?: number;
  payloadBytes?: number;
  etag?: string | null;
}

export interface HokagePiPriceData {
  currency: string;
  price: number;
  priceUsd: number;
  change24h: number;
  source: string;
  updatedAt: string;
  latencyMs: number;
  raw: unknown;
}

export interface HokageConversionData {
  amount: number;
  from: HokageCurrencyCode;
  to: HokageCurrencyCode;
  convertedAmount: number;
  rate: number;
  piPriceBrl: number;
  piPriceUsd: number;
  source: string;
  updatedAt: string;
  latencyMs: number;
  raw: unknown;
}

export interface HokageWalletValidationData {
  address: string;
  valid: boolean;
  isSecretKey: boolean;
  errorCode?: string;
  message: string;
  latencyMs: number;
  raw: unknown;
}
