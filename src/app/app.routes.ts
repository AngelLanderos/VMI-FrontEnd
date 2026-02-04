import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { LoginComponent } from './users/login/login.component';

export const routes: Routes = [

  // 🔐 Login
  {
    path: 'login',
    loadComponent: () =>
      import('./users/login/login.component')
        .then(m => m.LoginComponent)
  },

  // 🧱 Dashboard Layout
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component')
        .then(m => m.DashboardComponent),
    children: [
      {
        path: '',
        redirectTo: 'inbounds',
        pathMatch: 'full'
      },
      {
        path: 'landing',
        loadChildren: () =>
          import('./components/landing/landing.routes')
            .then(m => m.LandingRoutes)
      },
      {
        path: 'inbounds',
        loadChildren: () =>
          import('../app/components/inbounds/inbound.routes')
            .then(m => m.InboundRoutes)
      },
      {
        path: 'outbounds',
        loadChildren: () =>
          import('../app/components/outbounds/outbound.routes')
            .then(m => m.InboundRoutes)
      },
      {
        path: 'inventory',
        loadChildren: () =>
          import('../app/components/inventory/inventory.routes')
            .then(m => m.InventoryRoutes)
      },
      {
        path: '**',
        redirectTo: 'inbounds'
      }
    ]
  },

  {
    path: '**',
    redirectTo: 'login'
  }
];
