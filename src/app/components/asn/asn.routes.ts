import { Routes } from '@angular/router';

export const ASNRoutes: Routes = [
  {
    path: '',
    loadComponent: () => import('./asn.component').then((m) => m.ASNComponent),
  },
];
