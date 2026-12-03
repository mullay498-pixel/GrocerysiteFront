import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-manage-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-order.component.html',
  styleUrls: ['./manage-order.component.css']
})
export class ManageOrderComponent implements OnInit {

  statuses = ['Pending', 'Shipped', 'Delivered', 'Cancelled'];
  orders: any[] = [];

  constructor(private service: OrderService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(data => {
      this.orders = data.map(o => ({
        ...o,
        shortId: o._id.slice(-6).toUpperCase(),
        products: o.items.map((i: any) => i.name + ' x ' + i.quantity).join(', ')
      }));
    });
  }

  updateStatus(o: any) {
    this.service.updateStatus(o._id, o.status).subscribe();
  }

  delete(id: string) {
    if (confirm('Delete this order?')) {
      this.service.delete(id).subscribe(() => this.load());
    }
  }
}