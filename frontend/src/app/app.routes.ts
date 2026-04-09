import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/lanes', pathMatch: 'full' },
  {
    path: 'lanes',
    loadComponent: () =>
      import('./features/lanes/lane-list/lane-list.component').then(m => m.LaneListComponent)
  },
  {
    path: 'lanes/new',
    loadComponent: () =>
      import('./features/lanes/lane-form/lane-form.component').then(m => m.LaneFormComponent)
  },
  {
    path: 'lanes/:id/edit',
    loadComponent: () =>
      import('./features/lanes/lane-form/lane-form.component').then(m => m.LaneFormComponent)
  },
  { path: '**', redirectTo: '/lanes' }
];
