import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../core/services/project.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss'
})
export class ProjectsComponent implements OnInit {

  username = '';

  projects: any[] = [];

  isLoading = false;

  showCreateModal = false;

  projectName = '';

  projectDescription = '';

  successMessage = '';

  projectNameError = false;

  projectDescriptionError = false;

  constructor(
    private router: Router,
    private projectService: ProjectService
  ) {}

  ngOnInit(): void {

    const user = localStorage.getItem('user');

    if (user) {

      this.username =
        JSON.parse(user).firstName;

    }

    this.loadProjects();

  }

  loadProjects(): void {

    this.isLoading = true;

    this.projectService
      .getProjects()
      .subscribe({
        next: (response) => {

          this.projects = response;

          this.isLoading = false;

        },
        error: (error) => {

          console.error(error);

          this.isLoading = false;

        }
      });

  }

  createProject(): void {

    this.showCreateModal = true;

  }

  closeModal(): void {

    this.showCreateModal = false;

    this.projectName = '';

    this.projectDescription = '';

    this.projectNameError = false;

    this.projectDescriptionError = false;

  }

  saveProject(): void {

    this.projectNameError =
      !this.projectName.trim();

    this.projectDescriptionError =
      !this.projectDescription.trim();

    if (
      this.projectNameError ||
      this.projectDescriptionError
    ) {
      return;
    }

    this.projectService
      .createProject({
        name: this.projectName,
        description: this.projectDescription
      })
      .subscribe({
        next: () => {

          this.successMessage =
            '✅ Project created successfully';

          this.closeModal();

          this.loadProjects();

          setTimeout(() => {

            this.successMessage = '';

          }, 3000);

        },

        error: (error) => {

          console.error(error);

        }
      });

  }

  openProject(project: any): void {

    console.log(project);

    this.router.navigate([
      '/dashboard'
    ]);

  }

  logout(): void {

    localStorage.clear();

    this.router.navigate(['/']);

  }

}