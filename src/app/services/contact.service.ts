import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private url = 'https://grocerysiteback.onrender.com//api/contact';

  constructor(private http: HttpClient) {}

  send(data: any) { return this.http.post(this.url, data); }

  getContacts() { return this.http.get<any>(this.url); }

  deleteContact(id: string) { return this.http.delete<any>(`${this.url}/${id}`); }
}