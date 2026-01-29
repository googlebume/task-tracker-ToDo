import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { TasksComponent } from './pages/tasks/tasks.component';
import { IonicLoginComponent } from './ionic-pages/ionic-login/ionic-login.component';
import { IonicTasksComponent } from './ionic-pages/ionic-tasks/ionic-tasks.component';
import { authGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'tasks',
    component: TasksComponent,
    canActivate: [authGuard]
  },
  {
    path: 'ionic/login',
    component: IonicLoginComponent
  },
  {
    path: 'ionic/tasks',
    component: IonicTasksComponent,
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: '/login'
  }
];
