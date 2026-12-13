import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'reviews',
  },
  {
    path: 'reviews',
    title: 'Access Reviews | Access Review Console',
    loadComponent: () =>
      import('./features/access-reviews/pages/review-dashboard/review-dashboard').then(
        ({ ReviewDashboard }) => ReviewDashboard,
      ),
  },
  {
    path: '**',
    redirectTo: 'reviews',
  },
];
