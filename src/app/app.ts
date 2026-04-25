import { Component, signal, OnInit } from '@angular/core';
import { FormulaireContact } from './formulaire-contact/formulaire-contact';
import { ListeContacts } from './liste-contacts/liste-contacts';
import { Contact } from './contact.interface';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormulaireContact, ListeContacts],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  protected readonly title = signal('angular-project');
  contacts: Contact[] = [];

  ngOnInit(): void {
    // Pré-remplir avec 2 contacts démo (Exercice 4 Partie C)
    this.contacts = [
      { nom: 'Ali Benali', email: 'ali@example.com', telephone: '0600000001' },
      { nom: 'Sara Alami', email: 'sara@example.com', telephone: '0600000002' },
    ];
    console.log('AppComponent initialisé avec', this.contacts.length, 'contacts');
  }

  ajouterContact(contact: Contact): void {
    // Utilisation de spread pour déclencher ngOnChanges (Astuce Exercice 4)
    this.contacts = [...this.contacts, contact];
    console.log('Contact ajouté :', contact);
  }

  supprimerContact(contact: Contact): void {
    this.contacts = this.contacts.filter(c => c !== contact);
    console.log(`Contact supprimé. Reste : ${this.contacts.length}`);
  }

  get messageStatut(): string {
    if (this.contacts.length === 0) return 'Carnet vide';
    if (this.contacts.length === 1) return '1 contact';
    return `${this.contacts.length} contacts`;
  }
}
