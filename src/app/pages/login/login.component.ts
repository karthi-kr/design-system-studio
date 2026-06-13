import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { NgClass } from '@angular/common';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink, NgClass],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  username = '';
  password = '';

  usernameError = false;
  passwordError = false;

  errorMessage = '';

  isLoading = false;

  showPassword = false;

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  login(): void {

    this.errorMessage = '';

    this.usernameError = !this.username.trim();
    this.passwordError = !this.password.trim();

    if (this.usernameError || this.passwordError) {
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(this.username)) {

      this.errorMessage =
        'Please enter a valid email';

      return;
    }

    this.isLoading = true;

    this.authService.login({
      email: this.username,
      password: this.password
    })
    .subscribe({
      next: (response) => {

        this.isLoading = false;

        localStorage.setItem(
          'token',
          response.token
        );

        localStorage.setItem(
          'user',
          JSON.stringify(response.user)
        );

        this.router.navigate(['/projects']);

      },
      error: (error) => {

        this.isLoading = false;

        this.errorMessage =
          error.error.message ||
          'Invalid email or password';

      }
    });

  }

}