import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-manage-contact',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './manage-contact.component.html',
  styleUrl: './manage-contact.component.css'
})
export class ManageContactComponent implements OnInit {

  contacts: any[] = [];

  constructor(private contactService: ContactService) {}

  ngOnInit() {
    this.loadContacts();
  }

  loadContacts() {
    this.contactService.getContacts().subscribe({
      next: (res) => (this.contacts = res.contacts),
      error: () => alert('Could not load messages')
    });
  }

  deleteContact(id: string) {
    if (!confirm('Delete this message?')) return;

    this.contactService.deleteContact(id).subscribe({
      next: () => this.loadContacts(),
      error: () => alert('Delete failed')
    });
  }
}