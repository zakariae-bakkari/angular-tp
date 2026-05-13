import { Component, inject } from '@angular/core';
import { FormulaireContact } from '../formulaire-contact/formulaire-contact';
import { ListeContacts } from '../liste-contacts/liste-contacts';
import { Contact } from '../contact.interface';
import { ContactService } from '../contact.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormulaireContact, ListeContacts],
  template: `
    <h4><b>PARENT : AppComponent</b></h4>
    <header>
      <h1>🔍 Gestionnaire de Contacts</h1>
      <span><b>Statut : </b>{{ contactService.getMessageStatut() }}</span>
    </header>

    <hr />
    <h4><b>EXERCICE 5 — Fonctionnalités Avancées (Partie C : Stats)</b></h4>
    <p>Nombre total : {{ contactService.contacts().length }}</p>

    <hr />

    <app-formulaire-contact (contactSauvegarde)="ajouterContact($event)"></app-formulaire-contact>

    <hr />

    <app-liste-contacts
      [contacts]="contactService.contacts()"
      (contactSupprime)="supprimerContact($event)"
    >
    </app-liste-contacts>
  `,
})
export class Home {
  contactService = inject(ContactService);

  ajouterContact(contact: Contact): void {
    this.contactService.addContact(contact);
  }

  supprimerContact(contact: Contact): void {
    this.contactService.removeContact(contact);
  }
}
