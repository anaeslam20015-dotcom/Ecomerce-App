import { Component } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../serves/auth.service';
import { CheckName, CheckPassword } from '../../../validators/validators';
import { SpinnerComponent } from '../../../../shared/components/spinner/spinner.component';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [ReactiveFormsModule, NgClass, SpinnerComponent, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  constructor(
    private authService: AuthService,
    private router: Router,
  ) {}
  loading = false;
  UserSignup = new FormGroup(
    {
      FullName: new FormControl('', [
        Validators.required,
        Validators.minLength(6),
        CheckName,
      ]),
      Email: new FormControl('', [Validators.required, Validators.email]),
      Password: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
      ]),
      ConfirmPassword: new FormControl('', [
        Validators.required,
        Validators.minLength(8),
      ]),
    },
    { validators: CheckPassword },
  );

  get FullName() {
    return this.UserSignup.get('FullName');
  }
  get Email() {
    return this.UserSignup.get('Email');
  }
  get Password() {
    return this.UserSignup.get('Password');
  }
  get ConfirmPassword() {
    return this.UserSignup.get('ConfirmPassword');
  }

  signup() {
    this.loading = true;
    const FullName = this.FullName?.value!;
    const email = this.Email?.value!;
    const password = this.Password?.value!;
    this.authService
      .register(FullName, email, password)
      .then(() => {
        alert('Account created successfully.');
        this.router.navigate(['/login']);
        this.UserSignup.reset();
      })
      .catch((error) => {
        if (error.code === 'auth/email-already-in-use') {
          alert('This email is already in use.');
        }
      })
      .finally(() => {
        this.loading = false;
      });
  }
}
