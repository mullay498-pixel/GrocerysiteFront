import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FeedbackService } from '../../services/feedback.service';

@Component({
  selector: 'app-manage-feedback',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './manage-feedback.component.html',
  styleUrl: './manage-feedback.component.css'
})
export class ManageFeedbackComponent implements OnInit {

  feedbacks: any[] = [];

  constructor(private feedbackService: FeedbackService) {}

  ngOnInit() {
    this.loadFeedbacks();
  }

  loadFeedbacks() {
    this.feedbackService.getFeedbacks().subscribe({
      next: (res) => (this.feedbacks = res.feedbacks),
      error: () => alert('Could not load feedbacks')
    });
  }

  deleteFeedback(id: string) {
    if (!confirm('Delete this feedback?')) return;

    this.feedbackService.deleteFeedback(id).subscribe({
      next: () => this.loadFeedbacks(),
      error: () => alert('Delete failed')
    });
  }
}