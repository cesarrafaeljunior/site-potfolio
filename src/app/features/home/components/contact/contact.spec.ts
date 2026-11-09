import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  of,
  Subject,
  throwError,
} from 'rxjs';
import {
  type Mock,
  vi,
} from 'vitest';

import { Contact } from './contact';
import {
  ContactMessage,
  ContactService,
} from './services/contact.service';

describe('Contact', () => {
  let component: Contact;
  let fixture: ComponentFixture<Contact>;
  let contactService: {
    send: Mock<(message: ContactMessage) => ReturnType<ContactService['send']>>;
  };

  beforeEach(async () => {
    contactService = {
      send: vi.fn(() => of({})),
    };

    await TestBed.configureTestingModule({
      imports: [Contact],
      providers: [
        {
          provide: ContactService,
          useValue: contactService,
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Contact);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should not send when the form is invalid', () => {
    component.submit();

    expect(contactService.send).not.toHaveBeenCalled();
    expect(component.contactForm.controls.name.touched).toBe(true);
  });

  it('should validate required fields and invalid email', () => {
    component.contactForm.patchValue({
      name: '',
      email: 'invalid-email',
      message: 'short',
    });
    component.submit();

    expect(component.contactForm.controls.name.invalid).toBe(true);
    expect(component.contactForm.controls.email.invalid).toBe(true);
    expect(component.contactForm.controls.message.invalid).toBe(true);
  });

  it('should reject emails without a complete domain', () => {
    component.contactForm.patchValue({
      name: 'Cesar',
      email: 'cesar@gmail',
      message: 'Mensagem valida para contato.',
    });

    component.submit();

    expect(component.contactForm.controls.email.invalid).toBe(true);
    expect(contactService.send).not.toHaveBeenCalled();
  });

  it('should send the expected payload', () => {
    fillValidForm();

    component.submit();

    expect(contactService.send).toHaveBeenCalledWith({
      name: 'Cesar',
      email: 'cesar@example.com',
      subject: 'Projeto',
      message: 'Mensagem valida para contato.',
    });
  });

  it('should trim text fields before sending', () => {
    component.contactForm.patchValue({
      name: '  Cesar  ',
      email: '  cesar@example.com  ',
      subject: 'Projeto',
      message: '  Mensagem valida para contato.  ',
      _gotcha: '',
    });

    component.submit();

    expect(contactService.send).toHaveBeenCalledWith({
      name: 'Cesar',
      email: 'cesar@example.com',
      subject: 'Projeto',
      message: 'Mensagem valida para contato.',
    });
  });

  it('should expose sending state while the request is active', () => {
    const request = new Subject<unknown>();
    contactService.send.mockReturnValue(request.asObservable());
    fillValidForm();

    component.submit();

    expect(component.submitState()).toBe('sending');
  });

  it('should show success and reset the form after sending', () => {
    fillValidForm();

    component.submit();

    expect(component.submitState()).toBe('success');
    expect(component.contactForm.controls.name.value).toBe('');
    expect(component.contactForm.controls.subject.value)
      .toBe('Oportunidade profissional');
  });

  it('should show error when sending fails', () => {
    contactService.send.mockReturnValue(
      throwError(() => new Error('request failed')),
    );
    fillValidForm();

    component.submit();

    expect(component.submitState()).toBe('error');
  });

  it('should copy the configured email', async () => {
    const writeText = vi.fn(() => Promise.resolve());

    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    });

    component.copyEmail();
    await Promise.resolve();

    expect(writeText).toHaveBeenCalledWith(component.contactEmail);
    expect(component.emailCopied()).toBe(true);
  });

  function fillValidForm(): void {
    component.contactForm.patchValue({
      name: 'Cesar',
      email: 'cesar@example.com',
      subject: 'Projeto',
      message: 'Mensagem valida para contato.',
      _gotcha: '',
    });
  }
});
