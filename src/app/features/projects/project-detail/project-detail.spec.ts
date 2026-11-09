import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';

import { ProjectDetail } from './project-detail';

describe('ProjectDetail', () => {
  async function setup(slug: string): Promise<ComponentFixture<ProjectDetail>> {
    await TestBed.configureTestingModule({
      imports: [ProjectDetail],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => slug,
              },
            },
            paramMap: of(convertToParamMap({ slug })),
          },
        },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(ProjectDetail);
    fixture.detectChanges();

    return fixture;
  }

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('should create with a project from the route slug', async () => {
    const fixture = await setup('plataforma-financeira');
    const component = fixture.componentInstance;

    expect(component).toBeTruthy();
    expect(component.project()?.title).toBe('Plataforma de Antecipação de Recebíveis');
  });

  it('should render case blocks without the placeholder copy', async () => {
    const fixture = await setup('plataforma-financeira');
    const text = fixture.nativeElement.textContent as string;

    expect(text).toContain('Minha atuação');
    expect(text).toContain('Desafios técnicos');
    expect(text).not.toContain('Página preparada para receber');
  });

  it('should render the OrbiaFly cases with documented galleries', async () => {
    const fixture = await setup('orbiafly-frontend');
    const component = fixture.componentInstance;
    const text = fixture.nativeElement.textContent as string;

    expect(component.project()?.title).toBe('OrbiaFly — Front-end');
    expect(component.gallery().length).toBeGreaterThan(1);
    expect(text).toContain('Arquitetura da solução');
    expect(text).toContain('Galeria');
  });

  it('should render the Archeion case with architecture and gallery', async () => {
    const fixture = await setup('archeion-stream');
    const component = fixture.componentInstance;
    const text = fixture.nativeElement.textContent as string;

    expect(component.project()?.title).toBe('Archeion Stream');
    expect(component.gallery().length).toBe(6);
    expect(text).toContain('Tailscale');
    expect(text).toContain('Galeria');
  });

  it('should render the missing state for an invalid slug', async () => {
    const fixture = await setup('slug-inexistente');
    const text = fixture.nativeElement.textContent as string;

    expect(fixture.componentInstance.project()).toBeUndefined();
    expect(text).toContain('Projeto não encontrado.');
  });
});
