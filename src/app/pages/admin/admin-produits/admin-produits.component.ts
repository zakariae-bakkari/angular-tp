import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ProduitService, Produit } from '../../../produit.service';

@Component({
  selector: 'app-admin-produits',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  template: `
    <div class="products-container">
      <header class="admin-header">
        <p class="section-tag">Inventaire & Stock</p>
        <h2>Gestion des Produits</h2>
        <p class="welcome-msg">Supervisez la disponibilité et le prix des articles technologiques.</p>
      </header>

      <div class="table-responsive">
        <table class="inventory-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Nom de l'article</th>
              <th>Catégorie</th>
              <th>Tarification</th>
              <th>Disponibilité</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            @for (p of inventory; track p.id) {
              <tr>
                <td class="id-cell">#{{ p.id }}</td>
                <td class="name-cell"><strong>{{ p.nom }}</strong></td>
                <td>{{ p.categorie }}</td>
                <td class="price-cell">{{ p.prix | currency:'MAD':'code':'1.0-0' }}</td>
                <td>
                  <span class="stock-indicator" [class.in-stock]="p.enStock" [class.out-of-stock]="!p.enStock">
                    {{ p.enStock ? 'En stock' : 'Rupture' }}
                  </span>
                </td>
                <td>
                  <div class="action-buttons">
                    <button class="action-btn edit-btn" (click)="editProduct(p)">✏️</button>
                    <button class="action-btn delete-btn" (click)="deleteProduct(p.id)">🗑️</button>
                  </div>
                </td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .products-container {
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

    /* Inventory Table Styling */
    .table-responsive {
      width: 100%;
      overflow-x: auto;
    }

    .inventory-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
      font-size: 0.9rem;
    }

    .inventory-table th {
      padding: 14px 16px;
      font-weight: 600;
      color: #565d68;
      border-bottom: 2px solid rgba(27, 29, 34, 0.08);
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
    }

    .inventory-table td {
      padding: 14px 16px;
      border-bottom: 1px solid rgba(27, 29, 34, 0.06);
      vertical-align: middle;
    }

    .id-cell {
      color: #b75f3a;
      font-weight: 600;
    }

    .name-cell {
      color: #1b1d22;
    }

    .price-cell {
      font-variant-numeric: tabular-nums;
      font-weight: 600;
      color: #1b1d22;
    }

    .stock-indicator {
      display: inline-flex;
      font-size: 0.76rem;
      font-weight: 600;
      padding: 4px 10px;
      border-radius: 6px;
    }

    .stock-indicator.in-stock {
      background: rgba(46, 125, 50, 0.08);
      color: #2e7d32;
    }

    .stock-indicator.out-of-stock {
      background: rgba(198, 40, 40, 0.08);
      color: #c62828;
    }

    .action-buttons {
      display: flex;
      gap: 6px;
    }

    .action-btn {
      width: 32px;
      height: 32px;
      padding: 0;
      border-radius: 8px;
      font-size: 0.85rem;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      box-shadow: none;
      transition: all 0.2s ease;
      background: rgba(27, 29, 34, 0.04);
      border: 1px solid rgba(27, 29, 34, 0.02);
    }

    .action-btn:hover {
      transform: translateY(-1px);
    }

    .edit-btn:hover {
      background: rgba(90, 107, 255, 0.1);
    }

    .delete-btn:hover {
      background: rgba(198, 40, 40, 0.1);
    }
  `]
})
export class AdminProduitsComponent implements OnInit {
  inventory: Produit[] = [];

  constructor(private produitService: ProduitService) {}

  ngOnInit(): void {
    this.inventory = this.produitService.getAll();
  }

  editProduct(p: Produit): void {
    console.log('✏️ Modification demandée pour le produit :', p.nom);
    alert(`[Simulé] Modification de "${p.nom}"`);
  }

  deleteProduct(id: number): void {
    console.warn('🗑️ Suppression demandée pour le produit ID :', id);
    alert(`[Simulé] Suppression du produit ID #${id}`);
  }
}
