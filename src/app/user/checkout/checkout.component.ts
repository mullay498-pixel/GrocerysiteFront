import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {

  fullName = '';
  email = '';
  phone = '';
  address = '';
  payment = 'COD';

  orderPlaced = false;

  constructor(
    public cart: CartService,
    private http: HttpClient,
    private router: Router
  ) {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.fullName = user.name || '';
    this.email = user.email || '';
  }

  get cartItems(): any[] {
    return this.cart.items;
  }

  get totalAmount(): number {
    return this.cart.getTotal();
  }

  placeOrder() {
    if (this.cart.items.length === 0) {
      alert('Your cart is empty');
      return;
    }
    if (this.phone.trim().length !== 10) {
      alert('Please enter a valid 10-digit mobile number');
      return;
    }
    if (this.address.trim() === '') {
      alert('Please enter delivery address');
      return;
    }

    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const order = {
      user: user.id,
      name: this.fullName,
      email: this.email,
      phone: this.phone,
      address: this.address,
      paymentMethod: this.payment,
      items: this.cart.items.map((i: any) => ({
        productId: i.id || i._id,
        name: i.name,
        price: i.price,
        quantity: i.quantity || i.qty || 1,
        image: i.image
      }))
    };

    this.http.post<any>('https://grocerysiteback.onrender.com//api/orders', order).subscribe({
      next: (res) => {
        this.cart.clear();
        this.router.navigate(['/user/payment', res.order._id]);
      },
      error: (err) => alert('Order failed: ' + (err.error?.message || err.message))
    });
  }
}