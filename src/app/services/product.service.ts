import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private url = 'https://grocerysiteback.onrender.com//api/products';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<any[]> { return this.http.get<any[]>(this.url); }
  addProduct(p: any): Observable<any> { return this.http.post(this.url, p); }
  updateProduct(id: string, p: any): Observable<any> { return this.http.put(`${this.url}/${id}`, p); }
  deleteProduct(id: string): Observable<any> { return this.http.delete(`${this.url}/${id}`); }
}