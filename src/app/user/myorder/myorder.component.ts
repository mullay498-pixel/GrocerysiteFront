import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-my-orders',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './myorder.component.html',
  styleUrls: ['./myorder.component.css']
})
export class MyOrdersComponent implements OnInit {

  orders: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    this.http.get<any[]>('https://grocerysiteback.onrender.com//api/orders/my/' + user.id)
      .subscribe({
        next: (data) => {
          this.orders = data.map(o => ({
            id: o._id.slice(-6).toUpperCase(),
            products: o.items.map((i: any) => i.name + ' x ' + i.quantity).join(', '),
            payment: o.paymentMethod,
            paymentStatus : o.paymentStatus || 'pending',
            total: o.totalAmount,
            status: o.status
          }));
        },
        error: () => alert('Could not load orders')
      });
  }
}