import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  nom = '';
  email = '';
  message = '';
  searchQuery = '';
  
  erreur = '';
  envoiReussi = false;

  constructor(private router: Router) {}

  envoyer(): void {
    if (!this.nom || !this.email || !this.message) {
      this.erreur = 'Veuillez renseigner tous les champs obligatoires du formulaire.';
      return;
    }

    this.erreur = '';
    this.envoiReussi = true;
    console.log('✉️ Message de contact envoyé :', {
      nom: this.nom,
      email: this.email,
      message: this.message,
    });

    // Simulated API delay before redirecting programmatically
    setTimeout(() => {
      this.envoiReussi = false;
      this.router.navigate(['/accueil']);
    }, 2000);
  }

  // Programmatic redirection utilizing query parameters
  rechercherProduit(): void {
    if (this.searchQuery.trim() !== '') {
      console.log('🔎 Recherche programmée initiée pour :', this.searchQuery);
      
      this.router.navigate(['/produits'], {
        queryParams: { q: this.searchQuery, tri: 'prix-asc' }
      });
    }
  }
}
