import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-categories',
  imports: [NgFor, RouterLink],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})

export class CategoriesComponent {

  categories = [
  {
    name: 'Fruits',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600',
    description: 'Fresh and juicy fruits'
  },
  {
    name: 'Vegetables',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600',
    description: 'Fresh green vegetables'
  },
  {
    name: 'Dairy Products',
    image: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=600',
    description: 'Milk, butter and cheese'
  },
  {
    name: 'Bakery',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600',
    description: 'Fresh bread and bakery items'
  },
  {
    name: 'Beverages',
    image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600',
    description: 'Juices and refreshing drinks'
  },
  {
    name: 'Grocery & Staples',
    image: 'images/Grocery.jpg',
    description: 'Rice, pulses and daily essentials'
  }
];
}
