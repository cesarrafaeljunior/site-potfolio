import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

import {
  PROJECT_CATEGORY_LABELS,
  PROJECTS,
} from '../data/projects.data';

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly slug = this.route.snapshot.paramMap.get('slug');

  readonly project = computed(() =>
    PROJECTS.find((item) => item.slug === this.slug),
  );

  readonly categoryLabels = PROJECT_CATEGORY_LABELS;
}
