import { Routes } from '@angular/router';
import { Cours2 } from './cours2/cours2';
import { Home } from './home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'cours2',
    component: Cours2,
  },
];
