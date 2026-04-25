import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Contact } from '../contact.interface';
@Component({
  selector: 'app-formulaire-contact',
  imports: [FormsModule, CommonModule],
  templateUrl: './formulaire-contact.html',
  styles: `
    .rouge { color: red; font-weight: bold; }
    .bleu { color: blue; font-weight: bold; }
    .vert { color: green; font-weight: bold; }
    .alerte-info {
      padding: 10px;
      background-color: #d1ecf1;
      color: #0c5460;
      border: 1px solid #bee5eb;
      border-radius: 4px;
      margin: 10px 0;
    }
  `,
})
export class FormulaireContact {
  titre: string = 'Formulaire de contact';
  version: string = 'Angular 21';

  // Propriétés pour l'interpolation
  prenom: string = 'Ahmed';
  note: number = 17;
  notes: number[] = [14, 16, 18, 12, 17];
  dateAujourdhui: string = new Date().toLocaleDateString('fr-FR');

  // Propriétés pour property binding
  imageUrl: string = 'https://picsum.photos/200/100';
  boutonActif: boolean = false;
  tailleTexte: number = 18;
  classeCSS: string = 'alerte-info';

  // Propriétés pour event binding
  compteur: number = 0;
  couleurBouton: string = 'gris';
  texteInput: string = '';
  incrementer(): void {
    this.compteur++;
  }
  decrementer(): void {
    if (this.compteur > 0) this.compteur--;
  }

  reinitialiser(): void {
    this.compteur = 0;
  }
  changerCouleur(c: string): void {
    this.couleurBouton = c;
  }
  onFrappe(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.texteInput = input.value;
  }

  // Propriétés liées au formulaire
  nom: string = '';
  email: string = '';
  telephone: string = '';
  age: number = 0;

  // Déclarer l'événement à émettre
  @Output() contactSauvegarde = new EventEmitter<Contact>();

  sauvegarder(): void {
    // Vérifier que les champs obligatoires sont remplis
    if (this.nom.trim() && this.email.trim()) {
      // Émettre le contact vers le parent
      this.contactSauvegarde.emit({
        nom: this.nom,
        email: this.email,
        telephone: this.telephone,
      });
      // Réinitialiser le formulaire
      this.nom = this.email = this.telephone = '';
    } else {
      alert("Veuillez remplir le nom et l'email.");
    }
  }
}
