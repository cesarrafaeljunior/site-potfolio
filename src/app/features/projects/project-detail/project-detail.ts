
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

import {
  PROJECT_CATEGORY_LABELS,
  Project,
  ProjectMedia,
  ProjectSection,
  ProjectSourceVisibility,
} from '../types/typesProject';

import { PROJECTS } from '../data/projects.data';

type DetailBlock = {
  eyebrow: string;
  title: string;
  content?: string[];
  items?: string[];
};

@Component({
  selector: 'app-project-detail',
  imports: [RouterLink],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.scss',
})
export class ProjectDetail {
  private readonly route = inject(ActivatedRoute);

  private readonly routeParams = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  readonly project = computed<Project | undefined>(() => {
    const slug = this.routeParams().get('slug');

    return PROJECTS.find((item) => item.slug === slug);
  });

  readonly detailBlocks = computed<DetailBlock[]>(() => {
    const project = this.project();

    if (!project) {
      return [];
    }

    const blocks: DetailBlock[] = [
      {
        eyebrow: '// Contexto',
        title: 'Contexto',
        content: project.context,
      },
      {
        eyebrow: '// Desafio',
        title: 'O problema / desafio',
        content: project.problem,
      },
      {
        eyebrow: '// Atuação',
        title: 'Minha atuação',
        content: project.role,
      },
      {
        eyebrow: '// Desafios técnicos',
        title: 'Desafios técnicos',
        items: project.technicalChallenges,
      },
      {
        eyebrow: '// Arquitetura',
        title: 'Arquitetura da solução',
        content: project.architecture,
      },
      {
        eyebrow: '// Decisões técnicas',
        title: 'Decisões técnicas',
        items: project.decisions,
      },
      {
        eyebrow: '// Integrações',
        title: 'Integrações',
        items: project.integrations,
      },
      {
        eyebrow: '// Aprendizados',
        title: 'Aprendizados',
        content: project.learnings,
      },
      ...(project.sections ?? []).map((section) =>
        this.toDetailBlock(section)
      ),
    ];

    return blocks.filter(
      (block) =>
        Boolean(block.content?.length || block.items?.length)
    );
  });

  readonly gallery = computed<ProjectMedia[]>(
    () => this.project()?.gallery ?? []
  );

  readonly mainGalleryItem = computed(
    () => this.gallery()[0]
  );

  readonly secondaryGalleryItems = computed(
    () => this.gallery().slice(1)
  );

  readonly categoryLabels = PROJECT_CATEGORY_LABELS;

  showGithubLink(project: Project): boolean {
    return (
      project.sourceVisibility === 'public' &&
      Boolean(project.links?.github)
    );
  }

  sourceNotice(project: Project): string | null {
    const fallbackLabels: Partial<
      Record<ProjectSourceVisibility, string>
    > = {
      private: 'Código-fonte privado',
      organization: 'Código-fonte da organização',
      'not-public': 'Código-fonte não público',
    };

    if (
      !project.sourceVisibility ||
      project.sourceVisibility === 'public'
    ) {
      return null;
    }

    return (
      project.sourceLabel ??
      fallbackLabels[project.sourceVisibility] ??
      null
    );
  }

  private toDetailBlock(section: ProjectSection): DetailBlock {
    return {
      eyebrow: '// Seção',
      title: section.title,
      content: section.content,
      items: section.items,
    };
  }
}
