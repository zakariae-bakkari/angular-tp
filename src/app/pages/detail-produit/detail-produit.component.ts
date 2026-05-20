import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { ProduitService, Produit } from '../../produit.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-detail-produit',
  standalone: true,
  imports: [RouterLink, CommonModule, CurrencyPipe],
  templateUrl: './detail-produit.component.html',
  styleUrl: './detail-produit.component.css',
})
export class DetailProduitComponent implements OnInit, OnDestroy {
  id = '';
  produit: Produit | undefined;
  private routeSub: Subscription | null = null;

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    // Subscribes to the paramMap Observable reactively.
    // This ensures the component refreshes if navigating between /produits/1 and /produits/2
    this.routeSub = this.route.paramMap.subscribe((params) => {
      this.id = params.get('id') || '';
      this.produit = this.produitService.getById(+this.id);
      console.log('Fiche produit chargée [ID:', this.id, '] →', this.produit?.nom || 'Introuvable');
    });
  }

  ngOnDestroy(): void {
    if (this.routeSub) {
      this.routeSub.unsubscribe();
    }
  }
}
