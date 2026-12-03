import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoryService } from '../../services/category.service';

@Component({
  selector: 'app-manage-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-categories.component.html',
  styleUrls: ['./manage-categories.component.css']
})
export class ManageCategoriesComponent implements OnInit {

  categories: any[] = [];
  category: any = { _id: '', name: '', description: '' };
  isEdit = false;

  constructor(private service: CategoryService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe(data => this.categories = data);
  }

  save() {
    if (!this.category.name) return;

    const body = {
      name: this.category.name,
      description: this.category.description
    };

    if (this.isEdit) {
      this.service.update(this.category._id, body).subscribe(() => {
        this.reset();
        this.load();
      });
    } else {
      this.service.add(body).subscribe({
        next: () => {
          this.reset();
          this.load();
        },
        error: (err) => alert(err.error?.message || 'Category add nahi zali')
      });
    }
  }

  edit(c: any) {
    this.category = { ...c };
    this.isEdit = true;
  }

  delete(id: string) {
    if (confirm('Delete this category?')) {
      this.service.delete(id).subscribe(() => this.load());
    }
  }

  reset() {
    this.category = { _id: '', name: '', description: '' };
    this.isEdit = false;
  }
}