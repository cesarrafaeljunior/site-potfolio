import { Component, computed, signal } from '@angular/core';

type ExperienceId = 'studies' | 'internship' | 'junior' | 'tech-lead';

type ExperienceStep = {
  id: ExperienceId;
  marker: string;
  title: string;
  company?: string;
  period: string;
  description: string;
  focus: string[];
  stack: string[];
};

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  readonly steps: ExperienceStep[] = [
    {
      id: 'studies',
      marker: 'Início',
      title: 'Estudos & Projetos',
      period: 'A partir dos 17 anos',
      description:
        'Primeiros estudos em programação, construção de projetos próprios e acadêmicos e exploração de diferentes stacks enquanto desenvolvia minha base técnica.',
      focus: ['Base técnica', 'Projetos próprios', 'Exploração de stacks'],
      stack: ['JavaScript', 'React', 'Node.js', 'Python', 'Java'],
    },
    {
      id: 'internship',
      marker: 'Dez 2023',
      title: 'Estágio em desenvolvimento',
      company: 'GF Innovation',
      period: 'dez/2023 - jun/2024',
      description:
        'Entrada no desenvolvimento profissional, trabalhando com Java, Spring Boot, Angular e PostgreSQL em sistemas de negócio, além de participar da evolução dos padrões e processos do time.',
      focus: ['Modelagem de dados', 'Microsserviços', 'Scrum'],
      stack: ['Java 17', 'Spring Boot 3', 'Angular', 'PostgreSQL'],
    },
    {
      id: 'junior',
      marker: 'Jun 2024',
      title: 'Desenvolvedor Júnior',
      company: 'GF Innovation',
      period: 'jun/2024 - set/2025',
      description:
        'Evolução para entregas mais completas, maior participação em integrações entre serviços, manutenção de sistemas em produção e decisões técnicas do dia a dia.',
      focus: ['APIs REST', 'Microsserviços', 'Integrações'],
      stack: ['Angular', 'Spring Boot', 'PostgreSQL'],
    },
    {
      id: 'tech-lead',
      marker: 'Hoje',
      title: 'Tech Lead',
      company: 'GF Innovation',
      period: 'set/2025 - atual',
      description:
        'Responsável pela condução técnica do time, definição de padrões, decisões arquiteturais, code reviews e acompanhamento das entregas, mantendo participação ativa no desenvolvimento.',
      focus: ['Liderança técnica', 'Arquitetura', 'Code Review'],
      stack: ['Integrações', 'Desenvolvimento hands-on', 'Qualidade'],
    },
  ];

  readonly selectedExperience = signal<ExperienceId>('tech-lead');
  readonly hoveredExperience = signal<ExperienceId | null>(null);

  readonly highlightedExperience = computed(
    () => this.hoveredExperience() ?? this.selectedExperience(),
  );

  readonly activeStep = computed(
    () => this.steps.find((step) => step.id === this.selectedExperience()) ?? this.steps[3],
  );

  readonly progress = computed(() => {
    const activeIndex = this.steps.findIndex(
      (step) => step.id === this.highlightedExperience(),
    );

    return `${(activeIndex / (this.steps.length - 1)) * 100}%`;
  });

  selectExperience(id: ExperienceId): void {
    this.selectedExperience.set(id);
  }

  previewExperience(id: ExperienceId): void {
    this.hoveredExperience.set(id);
  }

  clearPreview(): void {
    this.hoveredExperience.set(null);
  }
}
