import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-mycart',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './mycart.component.html',
  styleUrl: './mycart.component.css'
})
export class MycartComponent {

  constructor(private cart: CartService) {}

  get cartItems(): any[] {
    return this.cart.items;
  }

  get totalAmount(): number {
    return this.cart.getTotal();
  }

  increaseQuantity(index: number) {
    this.cart.items[index].quantity++;
    this.cart.save();
  }

  decreaseQuantity(index: number) {
    if (this.cart.items[index].quantity > 1) {
      this.cart.items[index].quantity--;
      this.cart.save();
    }
  }

  removeItem(index: number) {
    this.cart.remove(index);
  }
}