import { Routes } from '@angular/router';

export const InboundRoutes : Routes = [
      {
        path: '',
        loadComponent: () => import('./inbounds.component').then(m => m.Inbounds)
      },
      {
        path: ':id',
        loadComponent: () => import('./inbound-list/inbound-list.component').then(m => m.InboundList)
      },
      {
        path: ':id/part-numbers',
        loadComponent: () => import('./inbound-part-numbers/inbound-part-numbers.component').then(m => m.InboundPartNumbersComponent)
      }
];

