import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink],
  template: `
    <article class="card hero-card animation-rise">
      <p class="eyebrow">Angular 21 / Séance 4</p>
      <h1>Bienvenue sur CatalogueApp</h1>
      <p class="lede">
        Une plateforme moderne d'apprentissage du routage Angular. Découvrez la puissance 
        de la navigation SPA sans rechargement de page, la gestion des paramètres dynamiques, 
        la sécurisation de sections privées par Guards et le chargement différé (Lazy Loading).
      </p>

      <div class="cta-row">
        <button routerLink="/produits" type="button">📦 Explorer le catalogue</button>
        <button routerLink="/admin" class="ghost" type="button">🔒 Espace Administration</button>
      </div>
    </article>

    <section class="info-grid">
      <div class="card info-card animation-rise" style="animation-delay: 100ms;">
        <span class="icon">🗺️</span>
        <h3>Routage SPA complet</h3>
        <p class="copy">
          Navigation instantanée et préservation complète de l'état mémoire sans rechargement de page 
          grâce à <code>routerLink</code> et <code>routerLinkActive</code>.
        </p>
      </div>

      <div class="card info-card animation-rise" style="animation-delay: 200ms;">
        <span class="icon">⚡</span>
        <h3>Performance & Lazy Loading</h3>
        <p class="copy">
          Les sections lourdes comme l'espace d'administration sont découpées et chargées 
          exclusivement à la demande grâce à <code>loadComponent()</code>.
        </p>
      </div>

      <div class="card info-card animation-rise" style="animation-delay: 300ms;">
        <span class="icon">🛡️</span>
        <h3>Sécurité par Guards</h3>
        <p class="copy">
          Protection en temps réel des accès de navigation à l'aide de gardes fonctionnels 
          <code>CanActivateFn</code> avec redirection intelligente.
        </p>
      </div>
    </section>
  `,
  styles: [`
    :host {
      display: block;
      max-width: 1100px;
      margin: 0 auto;
      padding: 24px 20px 48px;
    }

    .hero-card {
      padding: 48px;
      margin-bottom: 32px;
      position: relative;
      overflow: hidden;
      background: rgba(255, 250, 242, 0.88);
      border: 1px solid rgba(27, 29, 34, 0.08);
      border-radius: 28px;
      box-shadow: 0 20px 50px rgba(27, 29, 34, 0.06);
    }

    .hero-card::after {
      content: '';
      position: absolute;
      top: -100px;
      right: -100px;
      width: 300px;
      height: 300px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(183, 95, 58, 0.08) 0%, transparent 70%);
      pointer-events: none;
    }

    .eyebrow {
      margin: 0 0 12px;
      text-transform: uppercase;
      letter-spacing: 0.22em;
      font-size: 0.75rem;
      font-weight: 600;
      color: #b75f3a;
    }

    h1 {
      font-family: 'Fraunces', Georgia, serif;
      font-size: clamp(2.2rem, 5vw, 3.8rem);
      line-height: 1.05;
      letter-spacing: -0.02em;
      color: #1b1d22;
      margin-bottom: 20px;
    }

    .lede {
      max-width: 72ch;
      color: #565d68;
      font-size: 1.15rem;
      line-height: 1.7;
      margin-bottom: 32px;
    }

    .cta-row {
      display: flex;
      flex-wrap: wrap;
      gap: 16px;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
    }

    .info-card {
      padding: 32px;
      background: rgba(255, 250, 242, 0.82);
      border: 1px solid rgba(27, 29, 34, 0.06);
      border-radius: 24px;
      box-shadow: 0 10px 30px rgba(27, 29, 34, 0.03);
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }

    .info-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 16px 40px rgba(27, 29, 34, 0.07);
    }

    .icon {
      font-size: 2.2rem;
      display: block;
      margin-bottom: 16px;
    }

    h3 {
      font-family: 'Fraunces', Georgia, serif;
      font-size: 1.35rem;
      color: #1b1d22;
      margin: 0 0 12px;
    }

    .copy {
      color: #565d68;
      font-size: 0.95rem;
      line-height: 1.6;
    }

    /* Animation class */
    .animation-rise {
      animation: rise-in 520ms cubic-bezier(0.16, 1, 0.3, 1) both;
    }

    @keyframes rise-in {
      from {
        opacity: 0;
        transform: translateY(20px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    @media (max-width: 640px) {
      .hero-card {
        padding: 32px 24px;
      }
      
      .cta-row button {
        width: 100%;
      }
    }
  `]
})
export class AccueilComponent {}
