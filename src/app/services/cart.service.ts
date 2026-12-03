import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartService {
  items: any[] = [];

  constructor() {
    const saved = localStorage.getItem('cart');
    if (saved) this.items = JSON.parse(saved);
  }

  add(product: any) {
    const found = this.items.find(i => i.name === product.name);
    if (found) {
      found.quantity++;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }
    this.save();
  }

  remove(index: number) {
    this.items.splice(index, 1);
    this.save();
  }

  getTotal() {
    return this.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  clear() {
    this.items = [];
    this.save();
  }

  save() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }
}