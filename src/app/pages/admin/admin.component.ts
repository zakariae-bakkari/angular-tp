import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="admin-layout">
      <!-- Sidebar Navigation Menu -->
      <aside class="admin-sidebar">
        <h2>🔒 Administration</h2>
        
        <nav>
          <a routerLink="/admin" routerLinkActive="actif" [routerLinkActiveOptions]="{ exact: true }">
            📊 Tableau de bord
          </a>
          <a routerLink="/admin/users" routerLinkActive="actif">
            👥 Utilisateurs
          </a>
          <a routerLink="/admin/produits" routerLinkActive="actif">
            📦 Produits
          </a>
        </nav>
        
        <div class="user-info">
          <span>Identifié en tant que :</span>
          <span class="user-email">{{ authService.getUtilisateur() || 'Admin factice' }}</span>
        </div>
      </aside>

      <!-- Main Workspace Panel -->
      <main class="admin-content">
        <!-- Sub-routed children render here -->
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styleUrl: './admin.component.css',
})
export class AdminComponent {
  constructor(public authService: AuthService) {}
}
