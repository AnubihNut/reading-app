import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'home' },
  {
    path: 'home',
    title: 'Home · Reading Room',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'library',
    title: 'Library · Reading Room',
    loadComponent: () =>
      import('./features/library/library.component').then((m) => m.LibraryComponent),
  },
  {
    path: 'reading',
    title: 'Reading · Reading Room',
    loadComponent: () =>
      import('./features/reading/reading.component').then((m) => m.ReadingComponent),
  },
  {
    path: 'statistics',
    title: 'Statistics · Reading Room',
    loadComponent: () =>
      import('./features/statistics/statistics.component').then((m) => m.StatisticsComponent),
  },
  {
    path: 'settings',
    title: 'Settings · Reading Room',
    loadComponent: () =>
      import('./features/settings/settings.component').then((m) => m.SettingsComponent),
  },
  {
    path: '**',
    title: 'Page not found · Reading Room',
    loadComponent: () =>
      import('./shared/not-found/not-found.component').then((m) => m.NotFoundComponent),
  },
];
