
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css'
})
export class PaymentComponent implements OnInit {

  orders: any[] = [];
  order: any = null;

  isList = true;
  method = 'COD';

  upiId = '';

  card = {
    number: '',
    name: '',
    expiry: '',
    cvv: ''
  };

  paid = false;
  loading = false;

  customer: any = {};

  private api = 'https://grocerysiteback.onrender.com//api/orders';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {

    const user = JSON.parse(
      localStorage.getItem('user') || '{}'
    );

    this.customer = user;

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {

      this.isList = false;

      this.http.get<any>(`${this.api}/${id}`).subscribe({

        next: (res) => {
          this.order = res.order || res;
          this.paid = false;
        },

        error: (err) => {
          console.error('Order loading error:', err);
          alert('Could not load order');
        }

      });

    } else {

      if (!user.id) {
        alert('Please login first');
        this.router.navigate(['/login']);
        return;
      }

      this.http.get<any[]>(`${this.api}/my/${user.id}`).subscribe({

        next: (res) => {
          this.orders = res || [];
        },

        error: (err) => {
          console.error('Payment loading error:', err);
          alert('Could not load payments');
        }

      });

    }
  }

  payNow(id: string): void {

    this.router.navigate(['/user/payment', id]);

  }

  pay(): void {

    if (!this.order || !this.order._id) {
      alert('Order details not available');
      return;
    }

    if (this.method === 'UPI' &&
        !/^[\w.-]+@[\w]+$/.test(this.upiId)) {

      alert('Enter a valid UPI ID (example: name@upi)');
      return;
    }

    if (this.method === 'Card') {

      if (
        !/^\d{16}$/.test(this.card.number.replace(/\s/g, '')) ||
        !this.card.name.trim() ||
        !this.card.expiry.trim() ||
        !/^\d{3}$/.test(this.card.cvv)
      ) {

        alert('Please enter valid card details');
        return;

      }
    }

    this.loading = true;

    this.http.put<any>(
      `${this.api}/${this.order._id}/payment`,
      {
        paymentMethod: this.method
      }
    ).subscribe({

      next: (res) => {

        this.order = res.order || res;

        this.paid = true;

        this.loading = false;

      },

      error: (err) => {

        console.error('Payment error:', err);

        this.loading = false;

        alert('Payment failed. Please try again.');

      }

    });

  }

  goToOrders(): void {

    this.router.navigate(['/user/myorder']);

  }

}
