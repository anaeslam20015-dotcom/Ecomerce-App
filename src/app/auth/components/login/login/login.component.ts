import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgClass } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../../serves/auth.service';
import { SpinnerComponent } from '../../../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, NgClass,SpinnerComponent],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  constructor(
    private auth: AuthService,
    private router: Router,
  ) {}
  loading = false;
  UserLogin = new FormGroup({
    Email: new FormControl('', [Validators.required, Validators.email]),
    Password: new FormControl('', [
      Validators.required,
      Validators.minLength(8),
    ]),
  });
  get Email() {
    return this.UserLogin.get('Email');
  }
  get Password() {
    return this.UserLogin.get('Password');
  }
  login() {
    this.loading = true;
    const email = this.Email?.value!;
    const password = this.Password?.value!;
    this.auth
      .login(email, password)
      .then(() => {
        this.router.navigate(['/account']);
        this.UserLogin.reset();
      })
      .catch(() => {
        alert('Incorrect email or password.');
      })
      .finally(() => {
        this.loading = false;
      });
  }
  SiginupPage() {
    this.router.navigate(['/signup']);
  }
}
