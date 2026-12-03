import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-user-contact-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contactus.component.html',
  styleUrls: ['./contactus.component.css']
})
export class UserContactUsComponent {
  form = { name: 'name', email: 'email', message: '' };
  sent = false;

  constructor(private service: ContactService) {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.form.name = user.name || '';
    this.form.email = user.email || '';
  }

 send() {
  if (!this.form.message) {
    alert('Please write your message');
    return;
  }

  this.service.send(this.form).subscribe({
    next: () => {
      this.sent = true;
      this.form.message = '';
    },
    error: () => alert('Could not send your message. Please try again.')
  });
}
}