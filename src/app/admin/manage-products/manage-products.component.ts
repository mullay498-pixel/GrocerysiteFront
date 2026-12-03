import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-manage-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-products.component.html',
  styleUrls: ['./manage-products.component.css']
})
export class ManageProductsComponent implements OnInit {

  products: any[] = [];

  product: any = { _id: '', name: '', category: '', price: 0, stock: 0, image: '' };
  isEdit = false;

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.productService.getProducts().subscribe(data => this.products = data);
  }

  save() {
    if (!this.product.name || !this.product.category) return;

    const body = {
      name: this.product.name,
      category: this.product.category,
      price: this.product.price,
      stock: this.product.stock,
      image: this.product.image
    };

    if (this.isEdit) {
      this.productService.updateProduct(this.product._id, body).subscribe(() => {
        this.reset();
        this.load();
      });
    } else {
      this.productService.addProduct(body).subscribe(() => {
        this.reset();
        this.load();
      });
    }
  }

  edit(p: any) {
    this.product = { ...p };
    this.isEdit = true;
  }

  delete(id: string) {
    if (confirm('Delete this product?')) {
      this.productService.deleteProduct(id).subscribe(() => this.load());
    }
  }

  reset() {
    this.product = { _id: '', name: '', category: '', price: 0, stock: 0, image: '' };
    this.isEdit = false;
  }
}