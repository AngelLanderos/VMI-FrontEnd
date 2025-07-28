import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { PerfomanceStatsComponent } from './pages/perfomance-stats/perfomance-stats.component';
import { TicketManagmentComponent } from './pages/ticket-managment/ticket-managment.component';

export const routes: Routes = [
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
      }
    ]
  },
  {
    path:'**',
    redirectTo: 'dashboard'
  }
];
