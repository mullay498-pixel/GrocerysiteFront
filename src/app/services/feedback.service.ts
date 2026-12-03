import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class FeedbackService {
  private url = 'https://grocerysiteback.onrender.com//api/feedback';

  constructor(private http: HttpClient) {}

  send(data: any) { return this.http.post(this.url, data); }

  addFeedback(data: any) { return this.http.post<any>(this.url, data); }

  getFeedbacks() { return this.http.get<any>(this.url); }

  deleteFeedback(id: string) { return this.http.delete<any>(`${this.url}/${id}`); }
}