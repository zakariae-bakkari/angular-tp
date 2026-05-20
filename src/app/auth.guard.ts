import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.estConnecte()) {
    return true; // ✅ Accès autorisé
  }

  // ❌ Non connecté : redirection vers la page de login
  console.warn('Guard : Accès refusé à ' + state.url + ' — redirection vers /login');
  return router.createUrlTree(['/login']);
};
