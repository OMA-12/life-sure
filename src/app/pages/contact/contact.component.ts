import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ContactFormDetails } from 'src/app/core/model/contactForm';
import { ContactService } from 'src/app/core/services/contact.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent {
  contactForm!: FormGroup;

  id: any









  constructor(private fb: FormBuilder, private contactService: ContactService) {
    this.contactForm = this.fb.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.minLength(11), Validators.maxLength(11)]],
      project: ['', Validators.required],
      subject: ['', Validators.required],
      message: ['']
    });
  }
  onSubmit() {
    if (this.contactForm.valid) {
      const contactFormDetails = new ContactFormDetails(
        this.id,
        this.contactForm.value.fullName,
        this.contactForm.value.email,
        this.contactForm.value.phoneNumber,
        this.contactForm.value.project,
        this.contactForm.value.subject,
        this.contactForm.value.message,
        new Date().toISOString()

      )

      this.contactService.createContact(contactFormDetails).subscribe({
        next: (response) => {
          console.log(contactFormDetails)
          this.contactForm.reset()
        },
        error(err) {
          console.error('An error occured', err)
        },
      })

    }
else {
        this.contactForm.reset
      }
    }
  }
