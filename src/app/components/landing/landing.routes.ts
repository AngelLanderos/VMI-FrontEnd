import { Routes } from "@angular/router";

export const LandingRoutes: Routes =[
  {
    path: '',
    loadComponent: () => import('./landing.component').then(m => m.Landing)
  },
  {
    path: 'partNumbers',
    loadComponent: () => import('./all-landing-part-numbers/all-landing-part-numbers.component').then(m => m.AllLandingPartNumbers)
  }
];
