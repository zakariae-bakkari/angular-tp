import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface UserAccount {
  id: number;
  name: string;
  email: string;
  role: 'Administrateur' | 'Éditeur' | 'Modérateur';
  status: 'Actif' | 'Inactif';
  lastLogin: string;
}

@Component({
  selector: 'app-admin-users',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="users-container">
      <header class="admin-header">
        <p class="section-tag">Sécurité & Comptes</p>
        <h2>Gestion des Utilisateurs</h2>
        <p class="welcome-msg">Visualisez et paramétrez les privilèges d'accès système.</p>
      </header>

      <!-- Users Responsive Table -->
      <div class="table-responsive">
        <table class="user-table">
          <thead>
            <tr>
              <th>Utilisateur</th>
              <th>Rôle</th>
              <th>Statut</th>
              <th>Dernière connexion</th>
            </tr>
          </thead>
          <tbody>
            @for (user of accounts; track user.id) {
              <tr>
                <td>
                  <div class="user-cell">
                    <span class="user-avatar">{{ user.name.charAt(0) }}</span>
                    <div class="user-details">
                      <span class="user-name">{{ user.name }}</span>
                      <span class="user-email">{{ user.email }}</span>
                    </div>
                  </div>
                </td>
                <td>
                  <span class="role-badge" [class]="user.role.toLowerCase()">
                    {{ user.role }}
                  </span>
                </td>
                <td>
                  <span class="status-indicator" [class]="user.status.toLowerCase()">
                    {{ user.status }}
                  </span>
                </td>
                <td class="time-cell">{{ user.lastLogin }}</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .users-container {
      display: flex;
      flex-direction: column;
    }

    .admin-header {
      margin-bottom: 24px;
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
      margin: 0 0 4px;
    }

    .welcome-msg {
      color: #565d68;
      font-size: 0.95rem;
    }

    /* Table layout styling */
    .table-responsive {
      width: 100%;
      overflow-x: auto;
    }

    .user-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 0.9rem;
    }

    .user-table th {
      padding: 14px 16px;
      font-weight: 600;
      color: #565d68;
      border-bottom: 2px solid rgba(27, 29, 34, 0.08);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .user-table td {
      padding: 14px 16px;
      border-bottom: 1px solid rgba(27, 29, 34, 0.06);
      vertical-align: middle;
    }

    .user-cell {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .user-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: rgba(183, 95, 58, 0.12);
      color: #b75f3a;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.9rem;
    }

    .user-details {
      display: flex;
      flex-direction: column;
    }

    .user-name {
      font-weight: 600;
      color: #1b1d22;
    }

    .user-email {
      font-size: 0.8rem;
      color: #565d68;
    }

    /* Badges */
    .role-badge {
      display: inline-flex;
      font-size: 0.72rem;
      font-weight: 600;
      padding: 4px 8px;
      border-radius: 6px;
    }

    .role-badge.administrateur {
      background: rgba(183, 95, 58, 0.1);
      color: #b75f3a;
    }

    .role-badge.éditeur {
      background: rgba(90, 107, 255, 0.08);
      color: #5a6bff;
    }

    .role-badge.modérateur {
      background: rgba(27, 29, 34, 0.06);
      color: #565d68;
    }

    .status-indicator {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 0.8rem;
      font-weight: 550;
    }

    .status-indicator::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 50%;
    }

    .status-indicator.actif {
      color: #2e7d32;
    }

    .status-indicator.actif::before {
      background: #2e7d32;
    }

    .status-indicator.inactif {
      color: #c62828;
    }

    .status-indicator.inactif::before {
      background: #c62828;
    }

    .time-cell {
      color: #565d68;
      font-variant-numeric: tabular-nums;
    }
  `]
})
export class AdminUsersComponent {
  accounts: UserAccount[] = [
    { id: 1, name: 'Zakariae Bakkari', email: 'zakariae.dev@gmail.com', role: 'Administrateur', status: 'Actif', lastLogin: '20-05-2026 à 19:44' },
    { id: 2, name: 'Sana Chakri', email: 'sana.chakri@univ.ma', role: 'Éditeur', status: 'Actif', lastLogin: '20-05-2026 à 14:12' },
    { id: 3, name: 'Test User', email: 'test@demo.com', role: 'Modérateur', status: 'Inactif', lastLogin: '18-05-2026 à 09:30' },
  ];
}
