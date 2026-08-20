import {
  Component,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { Header } from '../../shared/components/header/header';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Experience } from './components/experience/experience';
import { Projects } from './components/projects/projects';

@Component({
  selector: 'app-home',
  imports: [Header, About, Experience, Projects, Contact],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit, OnDestroy {

  readonly roleText = signal('');
  readonly roleTypingDone = signal(false);
  private readonly typingSpeed = 75;

  private readonly fullRoleText = 'TECH LEAD • SOFTWARE ENGINEER';
  private typingTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    const reducedMotion =
      typeof window.matchMedia === 'function'
        && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      this.roleText.set(this.fullRoleText);
      this.roleTypingDone.set(true);
      return;
    }

    this.typingTimer = setTimeout(() => {
      this.typeRole();
    }, 500);
  }

  ngOnDestroy(): void {
    if (this.typingTimer) {
      clearTimeout(this.typingTimer);
    }
  }

  private typeRole(index = 0): void {
    if (index >= this.fullRoleText.length) {
      this.roleTypingDone.set(true);
      return;
    }

    this.roleText.update(
      (current) => current + this.fullRoleText[index],
    );

    this.typingTimer = setTimeout(() => {
      this.typeRole(index + 1);
    }, this.typingSpeed);
  }

}
