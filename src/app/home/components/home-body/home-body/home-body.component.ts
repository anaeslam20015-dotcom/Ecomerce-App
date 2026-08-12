import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home-body',
  standalone: true,
  imports: [],
  templateUrl: './home-body.component.html',
  styleUrl: './home-body.component.css',
})
export class HomeBodyComponent {
  constructor(private router: Router) {}
  LoignPage() {
    this.router.navigate(['/login']);
  }
}
