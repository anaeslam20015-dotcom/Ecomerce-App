import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { NavbarComponent } from '../../../../shared/components/navbar/navbar.component';
import { AuthService } from '../../../../auth/serves/auth.service';

@Component({
  selector: 'app-acount',
  standalone: true,
  imports: [ RouterLink],
  templateUrl: './acount.component.html',
  styleUrl: './acount.component.css',
})
export class AcountComponent {
  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}
  Links: string[] = ['account', 'product', 'cart', 'orders'];
  user = this.auth.currentUser;

  logout() {
    this.auth.Logout().then(() => {
      this.router.navigate(['/login']);
    });
  }
}
