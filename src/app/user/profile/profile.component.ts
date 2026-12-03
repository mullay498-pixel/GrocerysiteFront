import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  user: any = {};
  editing = false;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    const saved = JSON.parse(localStorage.getItem('user') || '{}');

    this.http.get<any>('https://grocerysiteback.onrender.com//api/users/' + saved.id).subscribe({
      next: (res) => {
        this.user = res.user;
        localStorage.setItem('user', JSON.stringify({ ...saved, ...res.user, id: res.user._id }));
      },
      error: () => (this.user = saved)
    });
  }

  save() {
  const id = this.user._id || this.user.id;

  this.http.put<any>('https://grocerysiteback.onrender.com//api/users/' + id, {
    name: this.user.name,
    phone: this.user.phone
  }).subscribe({
    next: (res) => {
      this.user = res.user;
      const saved = JSON.parse(localStorage.getItem('user') || '{}');
      localStorage.setItem('user', JSON.stringify({ ...saved, ...res.user, id: res.user._id }));
      this.editing = false;
      alert('Profile updated');
    },
    error: (err) => {
      console.log(err);
      alert('Update failed: ' + (err.error?.message || err.message));
    }
  });
}
}