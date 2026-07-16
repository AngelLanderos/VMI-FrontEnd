import { Routes } from '@angular/router';

export const UsersRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./userManagment/userManagment').then((m) => m.UserManagment),
  },
];
