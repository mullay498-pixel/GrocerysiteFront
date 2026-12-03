import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-home',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  userName = 'User';

  categories = [
    { name: 'Fruits', image: 'images/fruit.webp' },
    { name: 'Vegetables', image: 'images/vegetables.jpg' },
    { name: 'Dairy Products', image: 'images/dairy.webp' },
    { name: 'Bakery', image: 'images/bakery.jpg' }
  ];

  features = [
    { icon: '🚚', title: 'Fast Delivery', text: 'Groceries at your door in no time.' },
    { icon: '🥦', title: 'Fresh Products', text: 'Hand-picked fresh fruits and vegetables.' },
    { icon: '💰', title: 'Best Prices', text: 'Great quality at affordable prices.' },
    { icon: '🔒', title: 'Secure Payment', text: 'Safe and easy checkout every time.' }
  ];
}