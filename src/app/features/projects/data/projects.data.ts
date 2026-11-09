import type { Project } from '../types/typesProject';

import { PROJECTS_PROFESSIONALS } from './professional/projects-professionals.data';
import { PROJECTS_PERSONAL } from './personal/projects-personal.data';
import { PROJECTS_ACADEMICS } from './academic/projects-academics.data';
import { PROJECTS_LABS } from './lab/projects-labs.data';

// Todos os projetos disponíveis no portfólio
export const PROJECTS: Project[] = [
  ...PROJECTS_PROFESSIONALS,
  ...PROJECTS_PERSONAL,
  ...PROJECTS_ACADEMICS,
  ...PROJECTS_LABS,
];

// Projetos marcados para destaque
export const FEATURED_PROJECTS: Project[] = PROJECTS.filter((project) => project.featured === true);

// Projeto principal em destaque
export const FEATURED_PROJECT: Project | undefined = FEATURED_PROJECTS[0];
