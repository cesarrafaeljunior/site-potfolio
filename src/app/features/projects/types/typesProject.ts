export type ProjectCategory = 'professional' | 'personal' | 'academic' | 'lab';

export type ProjectFilter = ProjectCategory | 'all';

export type ProjectSourceVisibility = 'public' | 'private' | 'organization' | 'not-public';

export type ProjectMedia = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectSection = {
  title: string;
  content?: string[];
  items?: string[];
};

export type ProjectLinks = {
  github?: string;
  deploy?: string;
  caseStudy?: string;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  shortDescription: string;
  description?: string[];
  coverImage?: string;
  cardImage?: string;
  coverImageAlt?: string;
  technologies: string[];
  links?: ProjectLinks;
  sourceVisibility?: ProjectSourceVisibility;
  sourceLabel?: string;
  featured?: boolean;
  detailPage?: boolean;
  gallery?: ProjectMedia[];
  context?: string[];
  problem?: string[];
  role?: string[];
  technicalChallenges?: string[];
  architecture?: string[];
  decisions?: string[];
  integrations?: string[];
  learnings?: string[];
  sections?: ProjectSection[];
};

export const PROJECT_CATEGORY_LABELS: Record<ProjectCategory, string> = {
  professional: 'Profissional',
  personal: 'Pessoal',
  academic: 'Acadêmico',
  lab: 'Lab',
};

export const PROJECT_FILTER_LABELS: Record<ProjectFilter, string> = {
  all: 'Todos',
  professional: 'Profissionais',
  personal: 'Pessoais',
  academic: 'Acadêmicos',
  lab: 'Labs',
};
