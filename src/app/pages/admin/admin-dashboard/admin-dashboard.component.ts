import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../auth.service';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [],
  template: `
    <div class="dashboard-container">
      <header class="admin-header">
        <p class="section-tag">Aperçu général</p>
        <h2>Tableau de bord de gestion</h2>
        <p class="welcome-msg">
          Bienvenue, <strong>{{ authService.getUtilisateur() }}</strong> !
        </p>
      </header>

      <!-- Statistical Grid Indicators -->
      <div class="stats-grid">
        <div class="stat-card">
          <span class="icon">📦</span>
          <div class="value">5</div>
          <span class="label">Produits actifs</span>
        </div>
        <div class="stat-card">
          <span class="icon">👥</span>
          <div class="value">3</div>
          <span class="label">Comptes utilisateurs</span>
        </div>
        <div class="stat-card">
          <span class="icon">📈</span>
          <div class="value">12</div>
          <span class="label">Ventes ce mois</span>
        </div>
      </div>

      <div class="action-footer">
        <button (click)="seDeconnecter()" type="button" class="btn-logout">
          🏠 Se déconnecter
        </button>
      </div>
    </div>
  `,
  styles: [`
    .dashboard-container {
      display: flex;
      flex-direction: column;
      height: 100%;
    }

    .admin-header {
      margin-bottom: 28px;
    }

    .section-tag {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.16em;
      font-weight: 600;
      color: #b75f3a;
      margin: 0 0 6px;
    }

    h2 {
      font-family: 'Fraunces', Georgia, serif;
      font-size: 1.8rem;
      color: #1b1d22;
      margin: 0 0 8px;
    }

    .welcome-msg {
      color: #565d68;
      font-size: 0.95rem;
    }

    /* Stats Cards Grid Layout */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
      gap: 16px;
      margin-bottom: 32px;
    }

    .stat-card {
      background: rgba(27, 29, 34, 0.04);
      border-radius: 16px;
      padding: 20px;
      display: flex;
      flex-direction: column;
      position: relative;
      overflow: hidden;
      border: 1px solid rgba(27, 29, 34, 0.02);
    }

    .stat-card .icon {
      font-size: 1.6rem;
      margin-bottom: 12px;
    }

    .stat-card .value {
      font-family: 'Fraunces', Georgia, serif;
      font-size: 2.2rem;
      font-weight: 700;
      color: #1b1d22;
      line-height: 1.1;
      margin-bottom: 4px;
    }

    .stat-card .label {
      font-size: 0.8rem;
      font-weight: 550;
      color: #565d68;
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    .action-footer {
      margin-top: auto;
      padding-top: 20px;
      border-top: 1px solid rgba(27, 29, 34, 0.06);
    }

    .btn-logout {
      background: #1b1d22;
      color: #f7f1e8;
      padding: 10px 24px;
      border-radius: 999px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 6px 12px rgba(27, 29, 34, 0.12);
      transition: all 0.2s ease;
    }

    .btn-logout:hover {
      background: #b75f3a;
      box-shadow: 0 6px 16px rgba(183, 95, 58, 0.2);
    }
  `]
})
export class AdminDashboardComponent {
  constructor(
    public authService: AuthService,
    private router: Router
  ) {}

  seDeconnecter(): void {
    this.authService.deconnecter();
    // Programmatic routing back to public landing page
    this.router.navigate(['/accueil']);
  }
}
