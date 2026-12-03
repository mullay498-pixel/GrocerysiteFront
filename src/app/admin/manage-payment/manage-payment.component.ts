
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-manage-payment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-payment.component.html',
  styleUrl: './manage-payment.component.css'
})
export class ManagePaymentComponent implements OnInit {

  orders: any[] = [];
  statuses = ['Pending', 'Paid', 'Refunded'];

  constructor(private orderService: OrderService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.orderService.getAll().subscribe({
      next: (res) => this.orders = res,
      error: () => alert('Could not load payments')
    });
  }

  changeStatus(o: any, status: string) {
    this.orderService.updatePaymentStatus(o._id, status).subscribe({
      next: () => {
        o.paymentStatus = status;
        o.editing = false;
      },
      error: () => alert('Update failed')
    });
  }

 editPayment(o: any) {
  o.editing = true;

  if (!o.paymentStatus) {
    o.paymentStatus = 'Pending';
  }

  o.oldStatus = o.paymentStatus;
}

  cancelEdit(o: any) {
    o.paymentStatus = o.oldStatus;
    o.editing = false;
  }

  deletePayment(id: string) {
    if (confirm('Are you sure you want to delete this payment?')) {
      this.orderService.delete(id).subscribe({
        next: () => {
          this.orders = this.orders.filter(o => o._id !== id);
          alert('Payment deleted successfully');
        },
        error: () => alert('Delete failed')
      });
    }
  }

  get totalPaid(): number {
    return this.orders
      .filter(o => o.paymentStatus === 'Paid')
      .reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
  }
}
