import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.css']
})
export class ContactUsComponent {
  form = { name: '', email: '', message: '' };
  sent = false;

  constructor(private service: ContactService) {}

  send() {
  if (!this.form.name || !this.form.email || !this.form.message) {
    alert('Please fill in all fields');
    return;
  }

  this.service.send(this.form).subscribe({
    next: () => {
      this.sent = true;
      this.form = { name: '', email: '', message: '' };
    },
    error: () => alert('Could not send your message. Please try again.')
  });
}

}