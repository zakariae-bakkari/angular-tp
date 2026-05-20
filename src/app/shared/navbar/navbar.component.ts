import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav class="navbar">
      <span class="logo" routerLink="/accueil" style="cursor: pointer;">
        ✨ CatalogueApp
      </span>

      <a routerLink="/accueil" routerLinkActive="actif" [routerLinkActiveOptions]="{ exact: true }">
        🏠 Accueil
      </a>

      <a routerLink="/produits" routerLinkActive="actif">
        📦 Produits
      </a>

      <a routerLink="/contact" routerLinkActive="actif">
        ✉️ Contact
      </a>

      <a routerLink="/admin" routerLinkActive="actif">
        🔒 Admin
      </a>

      <a routerLink="/login" routerLinkActive="actif">
        👤 Connexion
      </a>
    </nav>
  `,
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {}
