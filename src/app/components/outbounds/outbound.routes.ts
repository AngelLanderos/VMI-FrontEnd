import { Routes } from "@angular/router";

export const InboundRoutes : Routes = [
    {
      path: '',
      loadComponent: () => import('./outbounds.component').then(m => m.Outbounds)
    },
    {
      path: ':id',
      loadChildren: () => import('./outboundList/outboundList').then(m => m.OutboundList)
    },
    {
      path: ':id/part-numbers',
      loadComponent: () => import('./outbound-part-numbers/outbound-part-numbers.component').then(m => m.OutboundPartNumbersComponent)
    }
];
