import { Routes } from '@angular/router';
import { AccueilComponent } from './pages/accueil/accueil.component';
import { ProduitsComponent } from './pages/produits/produits.component';
import { DetailProduitComponent } from './pages/detail-produit/detail-produit.component';
import { ContactComponent } from './pages/contact/contact.component';
import { LoginComponent } from './pages/login/login.component';
import { PageIntrouvableComponent } from './pages/page-introuvable/page-introuvable.component';
import { authGuard } from './auth.guard';

// Eagerly imports child subpages of admin to mount them dynamically inside the lazy layout
import { AdminDashboardComponent } from './pages/admin/admin-dashboard/admin-dashboard.component';
import { AdminUsersComponent } from './pages/admin/admin-users/admin-users.component';
import { AdminProduitsComponent } from './pages/admin/admin-produits/admin-produits.component';

export const routes: Routes = [
  // 1. Redirection root to /accueil
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },

  // 2. Primary eager loaded public pages
  { path: 'accueil', component: AccueilComponent },
  { path: 'produits', component: ProduitsComponent },
  { path: 'produits/:id', component: DetailProduitComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },

  // 3. Protected Admin Layout (Loaded lazily for bundle optimization)
  {
    path: 'admin',
    loadComponent: () =>
      import('./pages/admin/admin.component').then((m) => m.AdminComponent),
    canActivate: [authGuard],
    children: [
      { path: '', component: AdminDashboardComponent },
      { path: 'users', component: AdminUsersComponent },
      { path: 'produits', component: AdminProduitsComponent },
    ],
  },

  // 4. Wildcard error page handler (MUST BE DECLARED LAST)
  { path: '**', component: PageIntrouvableComponent },
];
