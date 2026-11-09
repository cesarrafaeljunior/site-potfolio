import {
  afterNextRender,
  Component,
  OnDestroy,
  signal,
} from '@angular/core';

type SectionId = 'about' | 'experience' | 'projects' | 'contact';

type NavigationItem = {
  id: SectionId;
  label: string;
};

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(window:scroll)': 'onWindowScroll()',
  },
})
export class Header implements OnDestroy {
  readonly navigationItems: NavigationItem[] = [
    { id: 'about', label: 'Sobre' },
    { id: 'experience', label: 'Experiência' },
    { id: 'projects', label: 'Projetos' },
    { id: 'contact', label: 'Contato' },
  ];

  readonly scrolled = signal(false);
  readonly hidden = signal(false);
  readonly mobileMenuOpen = signal(false);
  readonly activeSection = signal<SectionId | null>(null);

  private observer?: IntersectionObserver;
  private lastScrollY = 0;

  constructor() {
    afterNextRender(() => {
      this.observeSections();
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  onWindowScroll(): void {
    const currentScrollY = window.scrollY;
    const scrollingDown = currentScrollY > this.lastScrollY;

    this.scrolled.set(currentScrollY > 24);
    this.hidden.set(
      scrollingDown && currentScrollY > 96 && !this.mobileMenuOpen(),
    );
    this.lastScrollY = Math.max(currentScrollY, 0);
    this.updateActiveSectionFromScroll();
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  private observeSections(): void {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      this.updateActiveSectionFromScroll();
      return;
    }

    const sections = this.getSections();

    this.observer = new IntersectionObserver(
      () => {
        this.updateActiveSectionFromScroll();
      },
      {
        rootMargin: '-34% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    for (const section of sections) {
      this.observer.observe(section);
    }

    this.updateActiveSectionFromScroll();
  }

  private updateActiveSectionFromScroll(): void {
    const sections = this.getSections();
    const viewportAnchor = window.innerHeight * 0.38;

    const activeSection = sections
      .map((section) => ({
        id: section.id as SectionId,
        distance: Math.abs(section.getBoundingClientRect().top - viewportAnchor),
      }))
      .sort((current, next) => current.distance - next.distance)
      .at(0);

    this.activeSection.set(activeSection?.id ?? null);
  }

  private getSections(): HTMLElement[] {
    return this.navigationItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => Boolean(section));
  }
}
