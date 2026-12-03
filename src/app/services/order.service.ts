import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class OrderService {

  private url = 'https://grocerysiteback.onrender.com//api/orders';

  constructor(private http: HttpClient) {}

  placeOrder(data: any) {
    return this.http.post<any>(this.url, data);
  }

  getMyOrders(userId: string) {
    return this.http.get<any[]>(`${this.url}/my/${userId}`);
  }

  getAll() { return this.http.get<any[]>(this.url); }

  updateStatus(id: string, status: string) {
    return this.http.put(`${this.url}/${id}/status`, { status });
  }

  updatePaymentStatus(id: string, paymentStatus: string) {
  return this.http.put<any>(
    `${this.url}/${id}/payment-status`,
    { paymentStatus }
  );
}
  delete(id: string) { return this.http.delete(`${this.url}/${id}`); }
}