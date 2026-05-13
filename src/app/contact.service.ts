import { Injectable, signal } from '@angular/core';
import { Contact } from './contact.interface';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  contacts = signal<Contact[]>([
    { nom: 'Ali Benali', email: 'ali@example.com', telephone: '0600000001' },
    { nom: 'Sara Alami', email: 'sara@example.com', telephone: '0600000002' },
  ]);

  constructor() {
    console.log('ContactService initialisé avec', this.contacts().length, 'contacts');
  }

  addContact(contact: Contact): void {
    this.contacts.set([...this.contacts(), contact]);
    console.log('Contact ajouté :', contact);
  }

  removeContact(contact: Contact): void {
    this.contacts.set(this.contacts().filter((c) => c !== contact));
    console.log(`Contact supprimé. Reste : ${this.contacts().length}`);
  }

  getMessageStatut(): string {
    const count = this.contacts().length;
    if (count === 0) return 'Carnet vide';
    if (count === 1) return '1 contact';
    return `${count} contacts`;
  }
}
