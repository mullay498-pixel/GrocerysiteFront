import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private url = 'https://grocerysiteback.onrender.com//api/categories';

  constructor(private http: HttpClient) {}

  getAll() { return this.http.get<any[]>(this.url); }
  add(c: any) { return this.http.post(this.url, c); }
  update(id: string, c: any) { return this.http.put(`${this.url}/${id}`, c); }
  delete(id: string) { return this.http.delete(`${this.url}/${id}`); }
}