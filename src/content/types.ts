import type { BrandIconName } from "../lib/brand-icons";

/** Line icons for concepts that have no brand mark. Mapped to lucide-react in `components/ui/TechIcon`. */
export type ConceptIconName =
  | "code"
  | "boxes"
  | "api"
  | "webhook"
  | "plug"
  | "layers"
  | "database"
  | "fields"
  | "mail"
  | "workflow"
  | "cart"
  | "file"
  | "dashboard"
  | "truck"
  | "globe"
  | "signature";

export type IconName = BrandIconName | ConceptIconName;

export interface SocialLink {
  label: string;
  href: string;
  /** Hidden from the site while false, e.g. until a real profile URL exists. */
  enabled: boolean;
}

export interface Profile {
  name: string;
  shortName: string;
  title: string;
  location: string;
  email: string;
  headline: string;
  intro: string;
  /** Path to a verified, current resume PDF in /public. Leave null to hide every resume button. */
  resumeUrl: string | null;
  careerStart: string;
}

export type TechCategory = "backend" | "cms" | "frontend" | "integrations" | "tools";

/**
 * professional: used in an employment role.
 * project: used to deliver one or more projects listed on this site.
 * working: familiar with it; limited documented production use.
 */
export type ExperienceLevel = "professional" | "project" | "working";

export interface Technology {
  name: string;
  category: TechCategory;
  icon: IconName;
  description: string;
  level: ExperienceLevel;
}

export interface ExperienceItem {
  company: string;
  role: string;
  /** ISO date: YYYY-MM or YYYY-MM-DD when the exact day is confirmed. */
  start: string;
  /** ISO date, or null for a current role. */
  end: string | null;
  location?: string;
  employmentType?: string;
  highlights: string[];
  stack: string[];
}

export type ProjectCategory = "laravel" | "wordpress" | "ecommerce" | "integrations" | "php";

export interface FlowStep {
  label: string;
  detail: string;
  icon?: IconName;
  /** Visual role of the node in diagrams. */
  kind: "source" | "service" | "store" | "target";
}

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: "docs" | "source" | "video" | "live";
}

export interface Project {
  slug: string;
  title: string;
  type: string;
  summary: string;
  categories: ProjectCategory[];
  stack: string[];
  featured?: boolean;
  /** Projects with enough documented detail get their own case-study page. */
  caseStudy: boolean;
  overview?: string;
  highlights: string[];
  contribution?: string[];
  /** "sequence" draws steps in order with arrows; "modules" draws independent parts of one system. */
  flow?: { title: string; layout?: "sequence" | "modules"; steps: FlowStep[] };
  endpoints?: { method: "GET" | "POST"; path: string; purpose: string }[];
  requirements?: string[];
  images?: ProjectImage[];
  links?: ProjectLink[];
}

export interface Capability {
  title: string;
  description: string;
  /** Slugs of projects that demonstrate the capability. */
  evidence: string[];
}

export interface CapabilityGroup {
  title: string;
  summary: string;
  items: Capability[];
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Education {
  institution: string;
  /** Shown only when set. */
  university: string | null;
  degree: string;
  start: number;
  end: number;
  grade: string;
  location: string;
}

export interface Leadership {
  role: string;
  organisation: string;
  start: number;
  end: number;
  highlights: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  detail: string;
  year?: number;
}
