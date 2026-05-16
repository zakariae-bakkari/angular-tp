import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Contact } from '../contact.interface';

@Component({
  selector: 'app-formulaire-contact',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './formulaire-contact.html',
  styleUrl: './formulaire-contact.css',
})
export class FormulaireContactComponent {
  @Output() contactAjoute = new EventEmitter<Contact>();

  nouveauContact: Contact = {
    nom: '',
    email: '',
    actif: true,
    score: 10,
    role: 'user',
  };

  ajouter(): void {
    if (this.nouveauContact.nom && this.nouveauContact.email) {
      this.contactAjoute.emit({ ...this.nouveauContact });
      this.nouveauContact = {
        nom: '',
        email: '',
        actif: true,
        score: 10,
        role: 'user',
      };
    }
  }
}
