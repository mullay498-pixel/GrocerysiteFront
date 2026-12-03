import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

  products = [
    
    
  { name: 'Apple',  price: 120, image: 'images/apple1.jpg' },
  { name: 'Banana', price: 60,  image: 'images/banana.jpg' },
  { name: 'Tomato', price: 40,  image: 'images/tomato.jpg' },
  { name: 'Milk',   price: 30,  image: 'images/milk.jpg' },
  { name: 'Carrot', price: 50,  image: 'images/carrot.webp' },
  { name: 'Bread',  price: 35,  image: 'images/Bread.jpg' },
  { name: 'Grapes', price: 90,  image: 'images/grapes.jpg' },
  { name: 'Potato', price: 30,  image: 'images/potato.avif' },

];

  addToCart(product: any) {
    alert(product.name + ' Added to Cart!');
  }
}