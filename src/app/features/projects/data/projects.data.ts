export type ProjectCategory =
  | 'professional'
  | 'personal'
  | 'academic'
  | 'lab';

export type ProjectFilter = ProjectCategory | 'all';

export type ProjectLink = {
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
  description: string;
  image: string;
  imageAlt: string;
  featured?: boolean;
  technologies: string[];
  links?: ProjectLink;
  detailPage?: boolean;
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

export const PROJECTS: Project[] = [
  {
    id: 'financial-platform',
    slug: 'plataforma-financeira',
    title: 'Plataforma Financeira',
    subtitle: 'Sistemas, integrações e evolução de produto',
    category: 'professional',
    description:
      'Atuação em sistemas financeiros com regras de negócio complexas, integrações entre serviços, evolução de arquitetura, desenvolvimento e liderança técnica.',
    image: '',
    imageAlt: 'Representação visual abstrata de uma plataforma financeira',
    featured: true,
    technologies: [
      'Java',
      'Spring Boot',
      'Angular',
      'PostgreSQL',
      'Docker',
      'Microsserviços',
      'APIs REST',
      'Integrações',
    ],
    links: {
      caseStudy: '/projects/plataforma-financeira',
    },
    detailPage: true,
  },
  {
    id: 'ascenda-crm',
    slug: 'ascenda-crm',
    title: 'Ascenda CRM',
    subtitle: 'CRM independente',
    category: 'personal',
    description:
      'Projeto independente de CRM, preparado para organizar contatos, oportunidades e rotinas comerciais.',
    image: '',
    imageAlt: 'Representação visual abstrata do Ascenda CRM',
    technologies: ['Produto', 'CRM', 'Interface', 'Organização'],
    links: {
      caseStudy: '/projects/ascenda-crm',
    },
    detailPage: true,
  },
  {
    id: 'kagefall',
    slug: 'kagefall',
    title: 'Kagefall',
    subtitle: 'MMORPG / Game Development',
    category: 'personal',
    description:
      'Projeto pessoal ligado a desenvolvimento de jogo/MMORPG e experimentação técnica.',
    image: '',
    imageAlt: 'Representação visual abstrata do projeto Kagefall',
    technologies: ['Game Development', 'MMORPG', 'Experimentação técnica'],
    links: {
      caseStudy: '/projects/kagefall',
    },
    detailPage: true,
  },
  {
    id: 'kenzie-kars',
    slug: 'kenzie-kars',
    title: 'Kenzie Kars',
    subtitle: 'Marketplace de veículos',
    category: 'academic',
    description:
      'Plataforma para compra e venda de veículos, construída em equipe, com anúncios, filtros, comentários e integração com dados da tabela FIPE.',
    image: '',
    imageAlt: 'Representação visual abstrata do Kenzie Kars',
    technologies: ['Equipe', 'Anúncios', 'Filtros', 'Comentários', 'FIPE'],
    links: {
      caseStudy: '/projects/kenzie-kars',
    },
    detailPage: true,
  },
  {
    id: 'digivice',
    slug: 'digivice',
    title: 'Digivice',
    subtitle: 'Angular + API Java',
    category: 'academic',
    description:
      'Aplicação Angular integrada a uma API desenvolvida em Java e Spring Boot para consulta e filtragem de Digimons.',
    image: '',
    imageAlt: 'Representação visual abstrata do Digivice',
    technologies: ['Angular', 'TypeScript', 'Java', 'Spring Boot', 'Docker'],
    links: {
      caseStudy: '/projects/digivice',
    },
    detailPage: true,
  },
  {
    id: 'market-maker',
    slug: 'market-maker',
    title: 'Market Maker',
    subtitle: 'Pedidos em tempo real',
    category: 'academic',
    description:
      'Sistema de gerenciamento de pedidos para restaurantes e bares, com autenticação, usuários, produtos, pedidos, banco de dados e comunicação em tempo real.',
    image: '',
    imageAlt: 'Representação visual abstrata do Market Maker',
    technologies: [
      'Node.js',
      'TypeScript',
      'Express',
      'PostgreSQL',
      'TypeORM',
      'Socket.IO',
    ],
  },
  {
    id: 'super-pong',
    slug: 'super-pong',
    title: 'Super Pong',
    subtitle: 'Game lab',
    category: 'lab',
    description:
      'Experimento menor ligado a estudo e desenvolvimento de jogos.',
    image: '',
    imageAlt: 'Representação visual abstrata do Super Pong',
    technologies: ['Games', 'Lógica', 'Interação'],
  },
  {
    id: 'websocket-test',
    slug: 'websocket-test',
    title: 'WebSocket Test',
    subtitle: 'Prova de conceito',
    category: 'lab',
    description:
      'Experimento técnico para validar comunicação em tempo real com WebSocket.',
    image: '',
    imageAlt: 'Representação visual abstrata do WebSocket Test',
    technologies: ['WebSocket', 'Realtime', 'Prova de conceito'],
  },
];

export const FEATURED_PROJECT =
  PROJECTS.find((project) => project.featured) ?? PROJECTS[0];
