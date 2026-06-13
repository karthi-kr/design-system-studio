import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterLink, NgClass],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.scss'
})
export class SignupComponent {

  firstName = '';
  lastName = '';
  email = '';
  password = '';
  confirmPassword = '';

  firstNameError = false;
  lastNameError = false;
  emailError = false;
  passwordError = false;
  confirmPasswordError = false;

  errorMessage = '';
  successMessage = '';

  isLoading = false;

  showPassword = false;
  showConfirmPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  clearErrors(): void {

    this.errorMessage = '';
    this.successMessage = '';

  }

  signup(): void {

    this.clearErrors();

    this.firstNameError = !this.firstName.trim();
    this.lastNameError = !this.lastName.trim();
    this.emailError = !this.email.trim();
    this.passwordError = !this.password.trim();
    this.confirmPasswordError = !this.confirmPassword.trim();

    if (
      this.firstNameError ||
      this.lastNameError ||
      this.emailError ||
      this.passwordError ||
      this.confirmPasswordError
    ) {
      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(this.email)) {

      this.errorMessage =
        'Please enter a valid email';

      return;
    }

    if (this.password !== this.confirmPassword) {

      this.errorMessage =
        'Passwords do not match';

      return;
    }

    this.isLoading = true;

    this.authService.signup({
      firstName: this.firstName,
      lastName: this.lastName,
      email: this.email,
      password: this.password
    })
    .subscribe({
      next: () => {

        this.isLoading = false;

        this.successMessage =
          'Account created successfully! Redirecting to login...';

        setTimeout(() => {

          this.router.navigate(['/']);

        }, 2000);

      },
      error: (error) => {

        this.isLoading = false;

        this.errorMessage =
          error.error.message ||
          'Signup Failed';

      }
    });

  }

}