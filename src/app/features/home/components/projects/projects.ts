import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  PROJECT_CATEGORY_LABELS,
  PROJECT_FILTER_LABELS,
  Project,
  ProjectCategory,
  ProjectFilter,
  ProjectSourceVisibility,
} from '../../../projects/types/typesProject';

import {
  FEATURED_PROJECT,
  PROJECTS,
} from '../../../projects/data/projects.data';

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  templateUrl: './projects.html',
  styleUrls: ['./projects-opening.scss', './projects.scss'],
})
export class Projects {
  private readonly router = inject(Router);

  readonly filters: ProjectFilter[] = ['all', 'professional', 'personal', 'academic', 'lab'];

  readonly filterLabels = PROJECT_FILTER_LABELS;
  readonly categoryLabels = PROJECT_CATEGORY_LABELS;
  readonly projects = PROJECTS;
  readonly featuredProject = FEATURED_PROJECT;
  readonly selectedCategory = signal<ProjectFilter>('all');

  readonly filteredProjects = computed(() => {
    const category = this.selectedCategory();

    if (category === 'all') {
      return this.projects;
    }

    return this.projects.filter((project) => project.category === category);
  });

  readonly filterCounts = computed(() => {
    const counts = {
      all: this.projects.length,
      professional: 0,
      personal: 0,
      academic: 0,
      lab: 0,
    } satisfies Record<ProjectFilter, number>;

    for (const project of this.projects) {
      counts[project.category] += 1;
    }

    return counts;
  });

  openProject(project: Project, event: MouseEvent): void {
    if (event.target instanceof Element && event.target.closest('a, button')) {
      return;
    }

    const route = this.detailRoute(project);

    if (route) {
      void this.router.navigate(route);
      return;
    }

    if (project.links?.caseStudy) {
      void this.router.navigateByUrl(project.links.caseStudy);
    }
  }

  selectCategory(category: ProjectFilter): void {
    this.selectedCategory.set(category);
  }

  categoryLabel(category: ProjectCategory): string {
    return this.categoryLabels[category];
  }

  hasLinks(project: Project): boolean {
    return Boolean(
      this.detailRoute(project) ||
      project.links?.caseStudy ||
      project.links?.deploy ||
      this.showGithubLink(project),
    );
  }

  detailRoute(project: Project): readonly ['/projects', string] | null {
    return project.detailPage ? ['/projects', project.slug] : null;
  }

  showGithubLink(project: Project): boolean {
    return project.sourceVisibility === 'public' && Boolean(project.links?.github);
  }

  sourceNotice(project: Project): string | null {
    const fallbackLabels: Partial<Record<ProjectSourceVisibility, string>> = {
      private: 'Código-fonte privado',
      organization: 'Código-fonte da organização',
      'not-public': 'Código-fonte não público',
    };

    if (!project.sourceVisibility || project.sourceVisibility === 'public') {
      return null;
    }

    return project.sourceLabel ?? fallbackLabels[project.sourceVisibility] ?? null;
  }
}
