import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./dashboard/dashboard').then(m => m.DashboardComponent) },
  { path: 'disposition', loadComponent: () => import('./disposition-form/disposition-form').then(m => m.DispositionFormComponent) },
  { path: 'excursion', loadComponent: () => import('./excursion-form/excursion-form').then(m => m.ExcursionFormComponent) },
  { path: '**', redirectTo: '' },
];
