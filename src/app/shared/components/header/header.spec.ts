import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should hide when scrolling down and show when scrolling up', () => {
    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 120,
    });

    component.onWindowScroll();

    expect(component.hidden()).toBe(true);

    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 80,
    });

    component.onWindowScroll();

    expect(component.hidden()).toBe(false);
  });
});
