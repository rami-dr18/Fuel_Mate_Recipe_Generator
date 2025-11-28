import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./components/home/home').then((m) => m.Home),
  },
  {
    path: 'profile-setup',
    loadComponent: () =>
      import('./components/profile-setup/profile-setup').then((m) => m.ProfileSetup),
  },
  {
    path: 'profile',
    loadComponent: () => import('./components/profile/profile').then((m) => m.Profile),
  },
  {
    path: 'recipe-generator',
    loadComponent: () =>
      import('./components/recipe-generator/recipe-generator').then((m) => m.RecipeGenerator),
  },
];
