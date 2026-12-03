import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  totalProducts = 0;
  totalOrders = 0;
  totalUsers = 0;
  totalSales = 0;

  recentOrders: any[] = [];

  constructor(private http: HttpClient) {}
  getProducts(order: any):string{
    return order.items?.map((i: any) => i.name).join(',') || '';
  }
  ngOnInit(): void {
    this.http.get<any>(
      'https://grocerysiteback.onrender.com//api/dashboard'
    ).subscribe({
      next: (data) => {
        this.totalProducts = data.totalProducts;
        this.totalOrders = data.totalOrders;
        this.totalUsers = data.totalCustomers;
        this.totalSales = data.totalSales;
        this.recentOrders = data.recentOrders || [];
      },
      error: (error) => {
        console.log('Dashboard API Error:', error);
      }
    });
  }
}