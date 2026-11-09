import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';

import { Projects } from './projects';

describe('Projects', () => {
  let component: Projects;
  let fixture: ComponentFixture<Projects>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projects],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Projects);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with all projects selected', () => {
    expect(component).toBeTruthy();
    expect(component.selectedCategory()).toBe('all');
    expect(component.filteredProjects().length).toBe(component.projects.length);
  });

  it('should filter projects by category', () => {
    component.selectCategory('lab');

    expect(component.filteredProjects().every((project) => project.category === 'lab')).toBe(true);
  });

  it('should calculate category counts from project data', () => {
    const counts = component.filterCounts();

    expect(counts.all).toBe(component.projects.length);
    expect(counts.academic).toBe(
      component.projects.filter((project) => project.category === 'academic').length,
    );
    expect(counts.lab).toBe(
      component.projects.filter((project) => project.category === 'lab').length,
    );
  });

  it('should not expose GitHub links for non-public source projects', () => {
    const featuredProject = component.featuredProject;

    expect(featuredProject).toBeDefined();
    if (!featuredProject) {
      throw new Error('Expected a featured project');
    }

    expect(featuredProject.sourceVisibility).toBe('not-public');
    expect(component.showGithubLink(featuredProject)).toBe(false);
    expect(component.sourceNotice(featuredProject)).toBe('Código-fonte não público');
  });

  it('should navigate when the featured card surface is clicked', () => {
    const router = TestBed.inject(Router);
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const featuredProject = component.featuredProject;
    expect(featuredProject).toBeDefined();
    if (!featuredProject) {
      throw new Error('Expected a featured project');
    }

    const card = (fixture.nativeElement as HTMLElement).querySelector(
      '.projects__featured',
    ) as HTMLElement;
    const heading = card.querySelector('h3') as HTMLHeadingElement;

    heading.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(navigate).toHaveBeenCalledWith(['/projects', featuredProject.slug]);
  });

  it('should mark the featured project and project cases as full-card links', () => {
    const element = fixture.nativeElement as HTMLElement;
    const featuredLink = element.querySelector('.projects__featured .projects__cta');
    const caseLinks = element.querySelectorAll('.projects__card .projects__case-link');
    const projectsWithCases = component.projects.filter((project) =>
      Boolean(component.detailRoute(project) || project.links?.caseStudy),
    );

    expect(featuredLink).not.toBeNull();
    expect(caseLinks.length).toBe(projectsWithCases.length);
  });
  it('should expose Archeion Stream as a public case with a cover', () => {
    const archeion = component.projects.find((project) => project.id === 'archeion-stream');

    expect(archeion).toBeDefined();
    expect(archeion?.detailPage).toBe(true);
    expect(archeion?.sourceVisibility).toBe('public');
    expect(archeion?.coverImage).toContain('/archeion-stream/dashboard.webp');
    expect(archeion?.links?.github).toBe('https://github.com/cesarrafaeljunior/archeion-stream');
  });

  it('should expose both OrbiaFly cases with covers and public repositories', () => {
    const orbiaflyProjects = component.projects.filter((project) =>
      project.id.startsWith('orbiafly-'),
    );

    expect(orbiaflyProjects).toHaveLength(2);
    expect(
      orbiaflyProjects.every(
        (project) =>
          project.detailPage &&
          project.sourceVisibility === 'public' &&
          Boolean(project.coverImage) &&
          Boolean(project.links?.github),
      ),
    ).toBe(true);
  });
});
