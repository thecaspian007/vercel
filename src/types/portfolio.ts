import type { ArticleCoverVariant } from "@/components/articles/ArticleIllustration";

export type ProjectCategory =
  | "Backend Engineering"
  | "Distributed Systems"
  | "Cloud Infrastructure"
  | "AI Engineering"
  | "Real-Time Systems"
  | "Architecture and Design";

export interface ProjectMetric {
  label: string;
  value: string;
  scope: "Platform Scale" | "Operational Impact" | "Business Reach" | "Competition" | "Individual";
  note?: string;
}

export interface ProjectFrontmatter {
  slug: string;
  title: string;
  shortTitle: string;
  organization: string;
  role: string;
  timeline: string;
  priority: number;
  featured: boolean;
  categories: ProjectCategory[];
  summary: string;
  problemStatement: string;
  contribution: string;
  keyOutcome: string;
  stack: string[];
  metrics: ProjectMetric[];
  relatedArticles: string[];
  relatedProjects: string[];
  githubUrl?: string;
  image?: string;
  productUrl?: string;
  productLabel?: string;
  videoUrl?: string;
  videoLabel?: string;
  hideHeaderMeta?: boolean;
  hideRelatedSection?: boolean;
  placeholderNotice?: string;
}

export interface ProjectData extends ProjectFrontmatter {
  content: string;
  headings: TocHeading[];
}

export interface ArticleFrontmatter {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime: string;
  tags: string[];
  relatedProjects: string[];
  featured: boolean;
  coverVariant?: ArticleCoverVariant;
}

export interface ArticleData extends ArticleFrontmatter {
  content: string;
  headings: TocHeading[];
}

export interface PlannedArticle {
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  relatedProjects: string[];
  outline: string[];
  status: "Planned" | "Outline";
}

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  location?: string;
  summary: string;
  focusAreas: string[];
  highlights: string[];
  relatedProjects?: string[];
}

export interface SkillDomain {
  domain: string;
  description: string;
  primary: string[];
  working: string[];
}

export interface AchievementItem {
  title: string;
  context: string;
  detail: string;
  url?: string;
  needsConfirmation?: boolean;
}

export interface AdditionalProject {
  title: string;
  category: string;
  context?: string;
  description: string;
  stack: string[];
  image?: string;
  githubUrl?: string;
  caseStudySlug?: string;
  note?: string;
}

export interface AssistantFaqItem {
  id: string;
  shortLabel: string;
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export type CommandCategory =
  | "Navigation"
  | "Case Studies"
  | "Articles"
  | "Skills"
  | "Actions";

export interface CommandPaletteItem {
  id: string;
  title: string;
  subtitle?: string;
  category: CommandCategory;
  keywords: string[];
  href?: string;
  external?: boolean;
  actionId?: "toggle-theme" | "open-feedback" | "copy-email" | "download-resume";
}

