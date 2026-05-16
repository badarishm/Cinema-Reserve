import { Routes } from '@angular/router';

import { AdminGuard } from './guards/admin.guard';
import { AuthGuard } from './guards/auth.guard';
import { AdminComponent } from './pages/admin/admin';
import { BookingComponent } from './pages/booking/booking';
import { DashboardComponent } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { RegisterComponent } from './pages/register/register';

export const routes: Routes = [

  {
    path: '',
    component: Login
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },

  {
    path: 'booking/:id',
    component: BookingComponent,
    canActivate: [AuthGuard]
  },

  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [AuthGuard, AdminGuard]
  },

  {
    path: '**',
    redirectTo: ''
  }
];