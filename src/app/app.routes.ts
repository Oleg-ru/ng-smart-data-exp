import { Routes } from '@angular/router';
import { DataExplorer } from '../pages/data-explorer/data-explorer';

export const routes: Routes = [
  {
    path: '',
    component: DataExplorer
  },
  {
    path: 'profile-binding',
    loadComponent: () => import('../pages/profile-bulder/profile-bulder').then(m => m.ProfileBulder)
  }

];
