import {
  Component,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-header',
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(window:scroll)': 'onWindowScroll()',
  },
})
export class Header {
  readonly scrolled = signal(false);
  readonly hidden = signal(false);
  readonly mobileMenuOpen = signal(false);

  private lastScrollY = 0;

  onWindowScroll(): void {
    const currentScrollY = window.scrollY;
    const scrollingDown = currentScrollY > this.lastScrollY;

    this.scrolled.set(currentScrollY > 24);
    this.hidden.set(
      scrollingDown && currentScrollY > 96 && !this.mobileMenuOpen(),
    );
    this.lastScrollY = Math.max(currentScrollY, 0);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
