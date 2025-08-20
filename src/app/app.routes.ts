import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { PerfomanceStatsComponent } from './pages/perfomance-stats/perfomance-stats.component';
import { TicketManagmentComponent } from './pages/ticket-managment/ticket-managment.component';
import { LoginComponent } from './users/login/login.component';
import { UserManagmentComponent } from './users/user-managment/user-managment.component';

export const routes: Routes = [
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    children: [
      {
        path: 'ticketManagment',
        component: TicketManagmentComponent
      },
      {
        path: 'stats',
        component: PerfomanceStatsComponent
      },
      {
        path: 'userManagment',
        component: UserManagmentComponent
      },
      {
        path: '**',
        redirectTo: 'ticketManagment'
      }
    ]
  },
  {
    path:'**',
    redirectTo: 'login'
  }
];
