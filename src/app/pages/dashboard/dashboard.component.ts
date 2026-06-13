import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NgClass } from '@angular/common';

import { TokenStudioComponent } from '../../features/token-studio/token-studio/token-studio.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    TokenStudioComponent,
    NgClass
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit {

  activeMenu = 'dashboard';

  username = '';

  userInitial = '';

  isMobile = window.innerWidth < 768;

  constructor(
    private router: Router
  ) {}

  ngOnInit(): void {

    const storedUser =
      localStorage.getItem('user');

    if (storedUser) {

      const user =
        JSON.parse(storedUser);

      this.username =
        user.firstName;

      this.userInitial =
        user.firstName.charAt(0).toUpperCase();

    }

  }

  logout(): void {

    localStorage.removeItem('token');

    localStorage.removeItem('user');

    this.router.navigate(['/']);

  }

  scrollToSection(
    sectionId: string,
    menu: string
  ): void {

    this.activeMenu = menu;

    document
      .querySelectorAll('.active-section')
      .forEach(element => {
        element.classList.remove('active-section');
      });

    const section =
      document.getElementById(sectionId);

    if (section) {

      section.classList.add('active-section');

      section.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });

    }

  }

}