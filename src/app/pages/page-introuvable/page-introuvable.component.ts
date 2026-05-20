import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-page-introuvable',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="error-card">
      <div class="error-code">404</div>
      <h2>Page introuvable</h2>
      <p>
        Oups ! Le chemin demandé n'existe pas ou a été déplacé. 
        Vérifiez l'URL saisie ou retournez à la page d'accueil.
      </p>
      
      <a routerLink="/accueil" class="btn-home">
        🏠 Retourner à l'accueil
      </a>
    </div>
  `,
  styleUrl: './page-introuvable.component.css',
})
export class PageIntrouvableComponent {}
