import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Experience } from './experience';

describe('Experience', () => {
  let component: Experience;
  let fixture: ComponentFixture<Experience>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Experience],
    }).compileComponents();

    fixture = TestBed.createComponent(Experience);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with Tech Lead selected', () => {
    expect(component).toBeTruthy();
    expect(component.selectedExperience()).toBe('tech-lead');
    expect(component.activeStep().title).toBe('Tech Lead');
  });

  it('should select an experience step', () => {
    component.selectExperience('junior');

    expect(component.selectedExperience()).toBe('junior');
    expect(component.activeStep().title).toBe('Desenvolvedor Júnior');
  });

  it('should preview and clear an experience step', () => {
    component.previewExperience('internship');

    expect(component.highlightedExperience()).toBe('internship');
    expect(component.activeStep().title).toBe('Estágio em desenvolvimento');

    component.clearPreview();

    expect(component.highlightedExperience()).toBe('tech-lead');
    expect(component.activeStep().title).toBe('Tech Lead');
  });

  it('should fill the timeline through the center of the highlighted step', () => {
    component.previewExperience('studies');
    expect(component.progress()).toBe('12.5%');

    component.previewExperience('junior');
    expect(component.progress()).toBe('62.5%');
  });
});
