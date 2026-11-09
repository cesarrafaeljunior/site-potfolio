import { Project } from '../../types/typesProject';

export const PROJECTS_PROFESSIONALS: Project[] = [
  {
    id: 'financial-platform',
    slug: 'plataforma-financeira',
    title: 'Plataforma de Antecipação de Recebíveis',
    subtitle: 'Modernização de legado, integrações e arquitetura distribuída',
    category: 'professional',
    shortDescription:
      'Atuação na modernização de uma plataforma B2B de antecipação de recebíveis, evoluindo uma base legada através de APIs, mensageria, integrações, modelagem de dados e práticas de arquitetura de software.',
    description: [
      'Atuação em uma plataforma financeira B2B voltada à antecipação de recebíveis, com regras de negócio complexas e integração com serviços financeiros.',
      'O projeto envolvia uma base legada em processo contínuo de modernização, reorganização de responsabilidades, evolução arquitetural e adoção de padrões e boas práticas.',
    ],
    featured: true,
    technologies: [
      'Java',
      'Spring Boot',
      'Angular',
      'TypeScript',
      'PostgreSQL',
      'Apache Kafka',
      'WebSocket',
      'Docker',
      'APIs REST',
      'Microsserviços',
      'Integrações',
    ],
    links: {
      caseStudy: '/projects/plataforma-financeira',
    },
    sourceVisibility: 'not-public',
    sourceLabel: 'Código-fonte não público',
    detailPage: true,
    context: [
      'O produto fazia parte de um ecossistema B2B com diferentes fluxos financeiros, integrações externas e necessidade constante de evolução sem interrupção da operação.',
      'Meu trabalho aconteceu dentro de um cenário de modernização gradual, onde novas funcionalidades precisavam conviver com estruturas existentes e decisões técnicas tinham impacto direto na manutenção e evolução da plataforma.',
    ],
    role: [
      'Atuei no desenvolvimento e manutenção de funcionalidades críticas, participando da análise técnica, implementação, revisão de código e evolução de padrões utilizados pela equipe.',
      'Também contribuí na organização da arquitetura, separação de responsabilidades, desenho de integrações e apoio técnico ao time durante decisões de implementação.',
      'Além da entrega de código, participei de discussões sobre impacto técnico, qualidade, legibilidade, consistência entre serviços e evolução sustentável da base.',
    ],
    technicalChallenges: [
      'Modernização gradual de uma aplicação legada.',
      'Evolução da arquitetura e separação de responsabilidades.',
      'Desenvolvimento e manutenção de APIs REST.',
      'Integrações com diferentes sistemas externos.',
      'Processamento assíncrono utilizando Apache Kafka.',
      'Modelagem e evolução de estruturas de dados.',
      'Comunicação em tempo real utilizando WebSocket.',
      'Aplicação de padrões de projeto e boas práticas de engenharia.',
      'Análise de impactos em um ambiente distribuído.',
      'Code review e definição de padrões técnicos.',
    ],
    learnings: [
      'Esse projeto fortaleceu minha visão sobre evolução incremental de sistemas em produção, especialmente em ambientes onde decisões pequenas podem gerar impactos amplos.',
      'Também consolidou minha experiência em arquitetura distribuída, integração entre serviços, revisão técnica e construção de software com foco em manutenção, clareza e continuidade do produto.',
    ],
  },
];
