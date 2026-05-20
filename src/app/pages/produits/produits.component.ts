import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ProduitService, Produit } from '../../produit.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-produits',
  standalone: true,
  imports: [RouterLink, CommonModule, CurrencyPipe],
  templateUrl: './produits.component.html',
  styleUrl: './produits.component.css',
})
export class ProduitsComponent implements OnInit, OnDestroy {
  produits: Produit[] = [];
  categories: string[] = ['Tous', 'Informatique', 'Périphérique', 'Moniteur', 'Audio'];
  
  // State variables synchronized with URL query params
  selectedCategory = 'Tous';
  searchQuery = '';
  sortBy = 'nom';

  private querySub: Subscription | null = null;

  constructor(
    private produitService: ProduitService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Subscribe to query parameters reactively
    this.querySub = this.route.queryParams.subscribe((params) => {
      this.searchQuery = params['q'] || '';
      this.selectedCategory = params['categorie'] || 'Tous';
      this.sortBy = params['tri'] || 'nom';

      this.loadAndFilterProducts();
    });
  }

  ngOnDestroy(): void {
    if (this.querySub) {
      this.querySub.unsubscribe();
    }
  }

  // Reloads products list based on current filters and sorting parameters
  private loadAndFilterProducts(): void {
    let list = this.produitService.getAll();

    // 1. Filter by category
    if (this.selectedCategory !== 'Tous') {
      list = list.filter((p) => p.categorie === this.selectedCategory);
    }

    // 2. Filter by search query (case-insensitive on name & category & desc)
    if (this.searchQuery.trim() !== '') {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.nom.toLowerCase().includes(q) ||
          p.categorie.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // 3. Sort products
    if (this.sortBy === 'prix-asc') {
      list.sort((a, b) => a.prix - b.prix);
    } else if (this.sortBy === 'prix-desc') {
      list.sort((a, b) => b.prix - a.prix);
    } else {
      // Default: sort by name
      list.sort((a, b) => a.nom.localeCompare(b.nom));
    }

    this.produits = list;
  }

  // Programmatic navigation to update query parameters in URL
  updateFilters(changes: { categorie?: string; q?: string; tri?: string }): void {
    const queryParams = {
      q: changes.q !== undefined ? (changes.q || null) : (this.searchQuery || null),
      categorie: changes.categorie !== undefined ? (changes.categorie !== 'Tous' ? changes.categorie : null) : (this.selectedCategory !== 'Tous' ? this.selectedCategory : null),
      tri: changes.tri !== undefined ? (changes.tri !== 'nom' ? changes.tri : null) : (this.sortBy !== 'nom' ? this.sortBy : null),
    };

    // Navigates in-place (updating search query parameters in URL)
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams,
      queryParamsHandling: 'merge', // merge with other parameters
    });
  }

  onSearchChange(event: Event): void {
    const val = (event.target as HTMLInputElement).value;
    this.updateFilters({ q: val });
  }

  onSortChange(event: Event): void {
    const val = (event.target as HTMLSelectElement).value;
    this.updateFilters({ tri: val });
  }
}
