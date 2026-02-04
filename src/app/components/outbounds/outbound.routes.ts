import { Routes } from "@angular/router";

export const InboundRoutes : Routes = [
    {
      path: '',
      loadComponent: () => import('./outbounds.component').then(m => m.Outbounds)
    },
    {
      path: 'part-numbers',
      loadComponent: () => import('./outbound-part-numbers/outbound-part-numbers.component').then(m => m.OutboundPartNumbersComponent)
    },
    {
      path: ':id',
      loadComponent: () => import('./outboundList/outboundList').then(m => m.OutboundList)
    }
];
