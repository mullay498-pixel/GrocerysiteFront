import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-feedback',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent {
  feedbacks = [
    { name: 'Rahul', rating: 5, message: 'Fresh vegetables and fast delivery. Very happy!' },
    { name: 'Jiya', rating: 4, message: 'Good quality products at a fair price.' },
    { name: 'Amit', rating: 5, message: 'Easy to order and the packaging was great.' },
    { name: 'Neha', rating: 4, message: 'Good quality products at a fair price.' },
    { name: 'Arohi', rating: 5, message: 'Easy to order and the packaging was great.' },
     { name: 'Kriti', rating: 5, message: 'Fresh vegetables and fast delivery. Very happy!' }
  ];

  stars(n: number): string {
    return '★'.repeat(n) + '☆'.repeat(5 - n);
  }
}