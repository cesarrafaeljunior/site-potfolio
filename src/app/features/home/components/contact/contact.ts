import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { finalize } from 'rxjs';

import { CONTACT_EMAIL } from './contact.config';
import {
  ContactMessage,
  ContactService,
} from './services/contact.service';

type SubmitState = 'idle' | 'sending' | 'success' | 'error';
type ContactControlName = 'name' | 'email' | 'message';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  private readonly formBuilder = inject(FormBuilder);
  private readonly contactService = inject(ContactService);
  private copyTimer?: ReturnType<typeof setTimeout>;

  readonly contactEmail = CONTACT_EMAIL;
  readonly emailCopied = signal(false);
  readonly copyFailed = signal(false);
  readonly submitState = signal<SubmitState>('idle');

  readonly contactForm = this.formBuilder.nonNullable.group({
    name: ['', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(100),
    ]],
    email: ['', [
      Validators.required,
      Validators.email,
      Validators.pattern(EMAIL_PATTERN),
      Validators.maxLength(160),
    ]],
    subject: ['Oportunidade profissional'],
    message: ['', [
      Validators.required,
      Validators.minLength(10),
      Validators.maxLength(3000),
    ]],
    _gotcha: [''],
  });

  copyEmail(): void {
    this.copyFailed.set(false);

    if (!navigator.clipboard) {
      this.copyFailed.set(true);
      return;
    }

    void navigator.clipboard.writeText(this.contactEmail)
      .then(() => {
        this.emailCopied.set(true);
        this.copyTimer = setTimeout(() => {
          this.emailCopied.set(false);
        }, 1800);
      })
      .catch(() => {
        this.copyFailed.set(true);
      });
  }

  submit(): void {
    this.normalizeForm();
    this.contactForm.markAllAsTouched();

    if (this.contactForm.invalid || this.submitState() === 'sending') {
      return;
    }

    if (this.contactForm.controls._gotcha.value) {
      this.contactForm.reset({
        name: '',
        email: '',
        subject: 'Oportunidade profissional',
        message: '',
        _gotcha: '',
      });
      return;
    }

    this.submitState.set('sending');

    this.contactService.send(this.buildMessage())
      .pipe(finalize(() => {
        if (this.submitState() === 'sending') {
          this.submitState.set('idle');
        }
      }))
      .subscribe({
        next: () => {
          this.submitState.set('success');
          this.contactForm.reset({
            name: '',
            email: '',
            subject: 'Oportunidade profissional',
            message: '',
            _gotcha: '',
          });
        },
        error: () => {
          this.submitState.set('error');
        },
      });
  }

  isInvalid(controlName: ContactControlName): boolean {
    const control = this.contactForm.controls[controlName];

    return control.touched && control.invalid;
  }

  private buildMessage(): ContactMessage {
    const value = this.contactForm.getRawValue();

    return {
      name: value.name,
      email: value.email,
      subject: value.subject,
      message: value.message,
    };
  }

  private normalizeForm(): void {
    const value = this.contactForm.getRawValue();

    this.contactForm.patchValue({
      name: value.name.trim(),
      email: value.email.trim(),
      message: value.message.trim(),
    });
  }
}
