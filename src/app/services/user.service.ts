import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class UserService {
  private url = 'https://grocerysiteback.onrender.com//api/users';

  constructor(private http: HttpClient) {}

  getUsers(): Observable<any> { return this.http.get<any>(this.url); }
  addUser(u: any): Observable<any> { return this.http.post(this.url, u); }
  updateUser(id: string, u: any): Observable<any> { return this.http.put(`${this.url}/${id}`, u); }
  deleteUser(id: string): Observable<any> { return this.http.delete(`${this.url}/${id}`); }
}