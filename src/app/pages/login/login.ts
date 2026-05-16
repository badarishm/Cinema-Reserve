import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {

  loginData = {
    email: '',
    password: ''
  };

  isLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {

    if (!this.loginData.email || !this.loginData.password) {
      this.errorMessage = 'Please enter email and password';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.loginData.email, this.loginData.password)
      .subscribe({

        next: (user: any) => {

          this.isLoading = false;

          if (user && user.role) {
            
            if (user.role === 'Admin') {
              this.router.navigate(['/admin']);
            } else {
              this.router.navigate(['/dashboard']);
            }
          } else {
            this.errorMessage = 'Invalid Credentials';
          }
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

          if (typeof serverMessage === 'string' && serverMessage) {
            this.errorMessage = serverMessage;
          } else if (err?.status === 401) {
            this.errorMessage = 'Unauthorized: please check your credentials';
          } else {
            this.errorMessage = 'Invalid email or password';
          }
        }
      });
  }
}