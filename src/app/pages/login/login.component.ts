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
  constructor(
    private router: Router
  ) {}

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }

  login() {

  localStorage.setItem(
    'username',
    this.username
  );

  this.router.navigate(['/dashboard']);

}
}