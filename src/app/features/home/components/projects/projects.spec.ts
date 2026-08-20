import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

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

    expect(component.filteredProjects().every((project) => project.category === 'lab'))
      .toBe(true);
  });

  it('should calculate category counts from project data', () => {
    const counts = component.filterCounts();

    expect(counts.all).toBe(component.projects.length);
    expect(counts.academic).toBe(3);
    expect(counts.lab).toBe(2);
  });
});
