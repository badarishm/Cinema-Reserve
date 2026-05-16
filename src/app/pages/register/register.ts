import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { Router } from '@angular/router';

import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],

  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  name = '';

  email = '';

  password = '';
  confirmPassword = '';

  isLoading = false;
  errorMessage = '';
  successMessage = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) { }

  register() {

    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      this.errorMessage = 'All fields are required';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    const body = {
      name: this.name,
      email: this.email,
      password: this.password
    };

    this.auth.register(body)
      .subscribe({

        next: () => {

          this.isLoading = false;
          this.successMessage = 'Registration successful! Please login.';
          this.errorMessage = '';
          this.name = '';
          this.email = '';
          this.password = '';
          this.confirmPassword = '';
          this.router.navigate(['/']);
        },

        error: (err) => {

          this.isLoading = false;
          console.log(err);

          let serverMessage = err?.error || err?.message || err?.statusText;
          if (typeof serverMessage === 'string') {
            serverMessage = serverMessage.trim();
            if (serverMessage.startsWith('System.Exception:')) {
              serverMessage = serverMessage.replace('System.Exception:', '').trim();
            }
          }

          this.errorMessage = typeof serverMessage === 'string' && serverMessage
            ? serverMessage
            : 'Registration failed';
        }
      });
  }
}