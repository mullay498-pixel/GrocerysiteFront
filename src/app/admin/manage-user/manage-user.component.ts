import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-manage-user',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-user.component.html',
  styleUrls: ['./manage-user.component.css']
})
export class ManageUserComponent implements OnInit {

  users: any[] = [];
  roles = ['user'];
  statuses = ['Active', 'Inactive'];

  user: any = { _id: '', name: '', email: '', phone: '', role: 'user', status: 'Active' };
  isEdit = false;

  constructor(private userService: UserService) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.userService.getUsers().subscribe({
      next: (res) => (this.users = res.users),
      error: () => alert('Could not load users')
    });
  }

  save() {
    if (!this.user.name || !this.user.email) {
      alert('Name and email are required');
      return;
    }

    const body = {
      name: this.user.name,
      email: this.user.email,
      phone: this.user.phone,
      role: this.user.role,
      status: this.user.status
    };

    if (this.isEdit) {
      this.userService.updateUser(this.user._id, body).subscribe({
        next: () => { this.reset(); this.load(); },
        error: () => alert('Update failed')
      });
    } else {
      this.userService.addUser(body).subscribe({
        next: () => { this.reset(); this.load(); },
        error: (err) => alert(err.error?.message || 'Add failed')
      });
    }
  }

  edit(u: any) {
    this.user = { ...u };
    this.isEdit = true;
  }

  delete(id: string) {
    if (confirm('Delete this user?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => this.load(),
        error: () => alert('Delete failed')
      });
    }
  }

  reset() {
    this.user = { _id: '', name: '', email: '', phone: '', role: 'user', status: 'Active' };
    this.isEdit = false;
  }
}