import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-guestlayout',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './guestlayout.component.html',
  styleUrl: './guestlayout.component.css'
})
export class GuestlayoutComponent {
}