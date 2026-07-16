import { Routes } from '@angular/router';

export const InventoryRoutes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./inventory.component').then((m) => m.Inventory),
  },
  {
    path: ':partNumber',
    loadComponent: () =>
      import('./inventoryList/inventoryList').then((m) => m.InventoryList),
  },
];
