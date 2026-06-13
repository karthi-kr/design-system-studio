import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { TokenStudioComponent } from './features/token-studio/token-studio/token-studio.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { authGuard } from './core/guards/auth.guard';
import { SignupComponent } from './pages/auth/signup/signup.component';
import { ProjectsComponent } from './pages/projects/projects.component';
export const routes: Routes = [

  {
    path: '',
    component: LoginComponent
  },

  {
    path: 'signup',
    component: SignupComponent
  },

  {
  path: 'projects',
  component: ProjectsComponent,
  canActivate: [authGuard]
},

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: '**',
    redirectTo: ''
  }

];