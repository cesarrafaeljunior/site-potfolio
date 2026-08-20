import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { FORMSPREE_ENDPOINT } from '../contact.config';

export interface ContactMessage {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private readonly http = inject(HttpClient);

  send(message: ContactMessage): Observable<unknown> {
    return this.http.post(
      FORMSPREE_ENDPOINT,
      {
        name: message.name,
        email: message.email,
        _replyto: message.email,
        subject: message.subject,
        _subject: message.subject,
        message: message.message,
      },
      {
        headers: new HttpHeaders({
          Accept: 'application/json',
        }),
      },
    );
  }
}
