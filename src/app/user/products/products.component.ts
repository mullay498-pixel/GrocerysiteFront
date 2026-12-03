import { Component } from '@angular/core';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent {

  constructor(private cart: CartService) {}

  selectedCategory: string = 'All';

  products = [

    // FRUITS
    { name: 'Apple', price: 120, image: '/images/apple1.jpg', category: 'Fruits' },
    { name: 'Banana', price: 60, image: '/images/banana.jpg', category: 'Fruits' },
    { name: 'Grapes', price: 90, image: '/images/grapes.jpg', category: 'Fruits' },
    { name: 'Orange', price: 80, image: '/images/Oranges.webp', category: 'Fruits' },
    { name: 'Mango', price: 100, image: '/images/mango.png', category: 'Fruits' },
    { name: 'Watermelon', price: 50, image: '/images/watermelon.jpg', category: 'Fruits' },
    { name: 'Dragon fruit', price: 70, image: '/images/D.webp', category: 'Fruits' },
    { name: 'Strawberry', price: 40, image: '/images/S.jpeg', category: 'Fruits' },

    // VEGETABLES
    { name: 'Tomato', price: 40, image: '/images/tomato.jpg', category: 'Vegetables' },
    { name: 'Carrot', price: 50, image: '/images/carrot.webp', category: 'Vegetables' },
    { name: 'Potato', price: 30, image: '/images/potato.avif', category: 'Vegetables' },
    { name: 'Onion', price: 35, image: '/images/O.webp', category: 'Vegetables' },
    { name: 'Cabbage', price: 40, image: '/images/C.webp', category: 'Vegetables' },
    { name: 'Cauliflower', price: 45, image: '/images/C1.jpg', category: 'Vegetables' },
    { name: 'Bell pepper', price: 40, image: '/images/Bell paper.jpg', category: 'Vegetables' },
    { name: 'Raddish', price: 45, image: '/images/raddish.jpg', category: 'Vegetables' },


    // DAIRY PRODUCTS
    { name: 'Milk', price: 30, image: '/images/milk.jpg', category: 'Dairy Products' },
    { name: 'Butter', price: 80, image: '/images/butter.webp', category: 'Dairy Products' },
    { name: 'Mozzarella-cheese', price: 120, image: '/images/Mozzarella-cheese.jpg', category: 'Dairy Products' },
    { name: 'Curd', price: 40, image: '/images/Curd.jpeg', category: 'Dairy Products' },
    { name: 'Paneer', price: 100, image: '/images/paneer.avif', category: 'Dairy Products' },
    { name: 'Ghee', price: 150, image: '/images/g.webp', category: 'Dairy Products' },
    { name: 'Lassi', price: 100, image: '/images/lassi.jpg', category: 'Dairy Products' },
    { name: 'Shrikhand', price: 150, image: '/images/Shrikhand.jpg', category: 'Dairy Products' },

    // BAKERY
    { name: 'Bread', price: 35, image: '/images/Bread.jpg', category: 'Bakery' },
    { name: 'Cake', price: 150, image: '/images/cake.jpg', category: 'Bakery' },
    { name: 'Bun', price: 30, image: '/images/bun.webp', category: 'Bakery' },
    { name: 'Cookies', price: 50, image: '/images/cookies.jpg', category: 'Bakery' },
    { name: 'Muffins', price: 60, image: '/images/Muffins.jpg', category: 'Bakery' },
    { name: 'Donuts', price: 70, image: '/images/donut.png', category: 'Bakery' },
    { name: 'Croissant', price: 60, image: '/images/Croissant.jpg', category: 'Bakery' },
    { name: 'Chocolate Brownie', price: 70, image: '/images/brownie.jpg', category: 'Bakery' },

    // SNACKS
    { name: 'Potato Chips', price: 20, image: '/images/chips.webp', category: 'Snacks' },
    { name: 'Biscuits', price: 30, image: '/images/biscuit.jpg', category: 'Snacks' },
    { name: 'Popcorn', price: 40, image: '/images/popcorn.webp', category: 'Snacks' },
    { name: 'Namkeen', price: 50, image: '/images/namkeen.png', category: 'Snacks' },
    { name: 'Chocolate', price: 40, image: '/images/chochlate.webp', category: 'Snacks' },
    { name: 'Noodles', price: 25, image: '/images/noodles.jpg', category: 'Snacks' },
    { name: 'Rosted Nuts', price: 40, image: '/images/rn.webp', category: 'Snacks' },
    { name: 'peanutchikki', price: 25, image: '/images/peanutchikki.webp', category: 'Snacks' },

    // BEVERAGES
    { name: 'Orange Juice', price: 60, image: '/images/Ojuice.avif', category: 'Beverages' },
    { name: 'Mango Juice', price: 50, image: '/images/Mjuice.webp', category: 'Beverages' },
    { name: 'Cold Drink', price: 40, image: '/images/coldrink.webp', category: 'Beverages' },
    { name: 'Green Tea', price: 100, image: '/images/green tea.webp', category: 'Beverages' },
    { name: 'Coffee', price: 120, image: '/images/coffee.jpeg', category: 'Beverages' },
    { name: 'Mineral Water', price: 20, image: '/images/water.jpg', category: 'Beverages' },
    { name: 'Milk Shake', price: 120, image: '/images/milkshake.webp', category: 'Beverages' },
    { name: 'Smoothie', price: 20, image: '/images/smoothy.jpg', category: 'Beverages' },

    // GROCERY & STAPLES
    { name: 'Rice', price: 80, image: '/images/rice.jpg', category: 'Grocery & Staples' },
    { name: 'Wheat Flour', price: 45, image: '/images/w.webp', category: 'Grocery & Staples' },
    { name: 'Sugar', price: 45, image: '/images/Sugar.jpg', category: 'Grocery & Staples' },
    { name: 'Toor Dal', price: 130, image: '/images/toor.webp', category: 'Grocery & Staples' },
    { name: 'Cooking Oil', price: 150, image: '/images/oil.webp', category: 'Grocery & Staples' },
    { name: 'Salt', price: 20, image: '/images/salt.jpg', category: 'Grocery & Staples' },
    { name: 'Turmeric powder', price: 150, image: '/images/turmeric.jpeg', category: 'Grocery & Staples' },
    { name: 'Dry Fruits', price: 20, image: '/images/dryfruit.jpg', category: 'Grocery & Staples' },

    // HOUSEHOLD PRODUCTS
    { name: 'Detergent', price: 100, image: '/images/detergent.webp', category: 'Household Products' },
    { name: 'Dishwash Liquid', price: 80, image: '/images/dishliquid.webp', category: 'Household Products' },
    { name: 'Floor Cleaner', price: 120, image: '/images/floor cleaner.avif', category: 'Household Products' },
    { name: 'Toilet Cleaner', price: 90, image: '/images/tc.avif', category: 'Household Products' },
    { name: 'Tissue Paper', price: 40, image: '/images/tissue.jpg', category: 'Household Products' },
    { name: 'Garbage Bags', price: 60, image: '/images/Gbag.jpg', category: 'Household Products' },
    { name: 'Tissue Paper', price: 40, image: '/images/tissue.jpg', category: 'Household Products' },
    { name: 'Garbage Bags', price: 60, image: '/images/Gbag.jpg', category: 'Household Products' }

  ];

  get filteredProducts() {

    if (this.selectedCategory === 'All') {
      return this.products;
    }

    return this.products.filter(
      product => product.category === this.selectedCategory
    );
  }

  filterProducts(category: string) {
    this.selectedCategory = category;
  }

  addToCart(product: { name: string; price: number; image: string }) {
    this.cart.add(product);
    alert(product.name + ' added to cart. Price: ₹' + product.price);
  }

}