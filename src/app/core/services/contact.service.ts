import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ContactFormDetails } from '../model/contactForm';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private apiUrl = 'https://lifesuredatabase-default-rtdb.firebaseio.com/';
  private http = inject(HttpClient);

  constructor() {}

  createContact(
    contactFormDetails: ContactFormDetails,
  ): Observable<{ name: string }> {
    return this.http.post<{ name: string }>(
      `${this.apiUrl}contact.json`,
      contactFormDetails,
    );
  }

  getFormContact(): Observable<ContactFormDetails[]> {
    return this.http
      .get<{ [key: string]: ContactFormDetails }>(`${this.apiUrl}contact.json`)
      .pipe(
        map ((response) => {
          let forms: ContactFormDetails[] = [];
          for (const key in response) {
            if (response.hasOwnProperty(key)) {
              forms.push({ ...response[key], id: key });
            }
          }
          console.log('Forms from database', forms);
          return forms;
          
        }),
      );
  }
}
