import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  FEATURED_PROJECT,
  PROJECT_CATEGORY_LABELS,
  PROJECT_FILTER_LABELS,
  PROJECTS,
  Project,
  ProjectCategory,
  ProjectFilter,
} from '../../../projects/data/projects.data';

@Component({
  selector: 'app-projects',
  imports: [RouterLink],
  templateUrl: './projects.html',
  styleUrls: ['./projects-opening.scss', './projects.scss'],
})
export class Projects {
  readonly filters: ProjectFilter[] = [
    'all',
    'professional',
    'personal',
    'academic',
    'lab',
  ];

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

  selectCategory(category: ProjectFilter): void {
    this.selectedCategory.set(category);
  }

  categoryLabel(category: ProjectCategory): string {
    return this.categoryLabels[category];
  }

  hasLinks(project: Project): boolean {
    return Boolean(
      project.links?.caseStudy
        || project.links?.deploy
        || project.links?.github,
    );
  }
}
