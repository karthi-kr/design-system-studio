import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  username = '';
  password = '';
  usernameError = false;
  passwordError = false;
  constructor(
    private router: Router
  ) {}

 login() {

  this.usernameError = !this.username.trim();
  this.passwordError = !this.password.trim();

  if (
    this.usernameError ||
    this.passwordError
  ) {
    return;
  }

  localStorage.setItem(
    'username',
    this.username
  );

  this.router.navigate(['/dashboard']);

}
}