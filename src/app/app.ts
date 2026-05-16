import { Component } from '@angular/core';
import { ContactService } from './contact.service';
import { Contact } from './contact.interface';
import { ListeContactsComponent } from './liste-contacts/liste-contacts';
import { FormulaireContactComponent } from './formulaire-contact/formulaire-contact';
import { StatsContactsComponent } from './stats-contacts/stats-contacts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ListeContactsComponent, FormulaireContactComponent, StatsContactsComponent],
  template: `
    <div class="container">
      <h1>📇 Gestionnaire de Contacts Angular 20</h1>

      <!-- Statistiques en haut -->
      <app-stats-contacts></app-stats-contacts>

      <hr />

      <!-- Formulaire d'ajout -->
      <app-formulaire-contact (contactAjoute)="onContactAjoute($event)"> </app-formulaire-contact>

      <hr />

      <!-- Liste des contacts -->
      <app-liste-contacts></app-liste-contacts>
    </div>
  `,
})
export class App {
  constructor(private contactService: ContactService) {}

  onContactAjoute(contact: Contact): void {
    this.contactService.ajouter(contact);
  }
}
