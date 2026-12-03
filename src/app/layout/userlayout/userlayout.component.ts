import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-userlayout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './userlayout.component.html',
  styleUrl: './userlayout.component.css'
})
export class UserlayoutComponent {
  cartItems: any[] = [
  { name: 'Fresh Apples', price: 120, quantity: 1 },
  { name: 'Potatoes', price: 40, quantity: 2 }
];

get totalAmount(): number {
  return this.cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
}

increaseQuantity(index: number) {
  this.cartItems[index].quantity++;
}

decreaseQuantity(index: number) {
  if (this.cartItems[index].quantity > 1) {
    this.cartItems[index].quantity--;
  }
}

removeItem(index: number) {
  this.cartItems.splice(index, 1);
}
}