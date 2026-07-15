import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ContactFormDetails } from 'src/app/core/model/contactForm';
import { ContactService } from 'src/app/core/services/contact.service';

@Component({
  selector: 'app-dash-board',
  templateUrl: './dash-board.component.html',
  styleUrls: ['./dash-board.component.css'],
})
export class DashBoardComponent implements OnInit {
  contacts: ContactFormDetails[] = [];
  selectedContact: any;
  showModal = false;
  taskToDelete: string | undefined;

  constructor(
    private contactService: ContactService,
    private http: HttpClient,
  ) {}
  ngOnInit(): void {
    this.contactService.getFormContact().subscribe((res) => {
      this.contacts = res;
      console.log('Some res:', res);
    });
  }

  openDeleteModal(contact: any) {
    this.taskToDelete = contact.id;
    this.selectedContact = contact;
    this.showModal = true;
  }

  closeModal() {
    this.taskToDelete=undefined
    this.showModal = false;
  }

  deleteContact() {
    if (this.taskToDelete) {
      this.http
        .delete(
          `https://lifesuredatabase-default-rtdb.firebaseio.com/contact/${this.taskToDelete}.json`
        )
        .subscribe(() => {
          this.contacts = this.contacts.filter(form => 
            form.id !== this.taskToDelete
          );
          this.taskToDelete = undefined;
        });
    } else {
      console.log("id is  undefined")
    }
    this.showModal= false
  }

  editContact(contact: any) {
    console.log('Edit', contact);

    // navigate to edit page
  }
}
