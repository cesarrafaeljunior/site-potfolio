import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  readonly detailsOpen = signal(false);

  toggleDetails(): void {
    this.detailsOpen.update((open) => !open);
  }
}
