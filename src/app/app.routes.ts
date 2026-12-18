import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then((m) => m.HomeComponent),
  },
  {
    path: 'start-a-project',
    loadComponent: () =>
      import('./pages/start-project/start-project.component').then((m) => m.StartProjectComponent),
  },
  {
    path: 'privacy-policy',
    loadComponent: () =>
      import('./pages/legal/legal-page.component').then((m) => m.LegalPageComponent),
    data: { docId: 'privacy' },
  },
  {
    path: 'terms-of-service',
    loadComponent: () =>
      import('./pages/legal/legal-page.component').then((m) => m.LegalPageComponent),
    data: { docId: 'terms' },
  },
  {
    path: 'refund-policy',
    loadComponent: () =>
      import('./pages/legal/legal-page.component').then((m) => m.LegalPageComponent),
    data: { docId: 'refund' },
  },
  {
    path: 'admin',
    loadComponent: () => import('./pages/admin/admin.component').then((m) => m.AdminComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
