import { Injectable } from '@angular/core';

export interface Produit {
  id: number;
  nom: string;
  prix: number;
  enStock: boolean;
  description: string;
  categorie: string;
}

@Injectable({ providedIn: 'root' })
export class ProduitService {
  private produits: Produit[] = [
    {
      id: 1,
      nom: 'Laptop Pro 15',
      prix: 8500,
      enStock: true,
      description: 'Processeur Intel i7, 16 Go RAM, SSD 512 Go, écran retina haute fidélité.',
      categorie: 'Informatique',
    },
    {
      id: 2,
      nom: 'Souris Wireless',
      prix: 150,
      enStock: true,
      description: 'Ergonomique, connexion sans fil 2.4Ghz, autonomie longue durée de 12 mois.',
      categorie: 'Périphérique',
    },
    {
      id: 3,
      nom: 'Clavier Mécanique',
      prix: 300,
      enStock: false,
      description: 'Switches Cherry MX Red réactifs, rétroéclairage RGB complet, châssis en aluminium.',
      categorie: 'Périphérique',
    },
    {
      id: 4,
      nom: 'Écran 4K 27"',
      prix: 3200,
      enStock: true,
      description: 'Dalle IPS premium, fréquence 144Hz, compatibilité HDR400, port USB-C Power Delivery.',
      categorie: 'Moniteur',
    },
    {
      id: 5,
      nom: 'Casque Audio ANC',
      prix: 450,
      enStock: true,
      description: 'Réduction active du bruit de pointe, liaison Bluetooth 5.2, jusqu\'à 30 heures d\'autonomie.',
      categorie: 'Audio',
    },
  ];

  getAll(): Produit[] {
    return this.produits;
  }

  getById(id: number): Produit | undefined {
    return this.produits.find((p) => p.id === id);
  }

  getByCategorie(cat: string): Produit[] {
    return this.produits.filter((p) => p.categorie === cat);
  }
}
