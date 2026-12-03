import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { FeedbackService } from '../../services/feedback.service';

@Component({
  selector: 'app-user-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class UserFeedbackComponent {
  form = { name: '', email: '', rating: 5, message: '' };
  ratings = [1, 2, 3, 4, 5];
  sent = false;

  constructor(private service: FeedbackService) {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.form.name = user.name || '';
    this.form.email = user.email || '';
  }

  send() {
    if (!this.form.message) {
      alert('Please write your feedback');
      return;
    }

    this.service.send(this.form).subscribe({
      next: () => {
        this.sent = true;
        this.form.message = '';
        this.form.rating = 5;
      },
      error: () => alert('Could not send your feedback. Please try again.')
    });
  }
}