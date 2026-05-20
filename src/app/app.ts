import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NavbarComponent } from './shared/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, NavbarComponent],
  template: `
    <main class="shell">
      <!-- Glow ambient background orb -->
      <div class="orb orb-one"></div>

      <!-- Unified elegant header navigation -->
      <app-navbar></app-navbar>

      <!-- Dynamic Page Presentation Workspace -->
      <div class="content-wrapper">
        <router-outlet></router-outlet>
      </div>
    </main>
  `,
  styles: [`
    :host {
      display: block;
      width: 100%;
      min-height: 100vh;
    }

    .shell {
      position: relative;
      width: 100%;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }

    /* Ambient glowing orbs */
    .orb {
      position: fixed;
      width: 450px;
      height: 450px;
      border-radius: 50%;
      filter: blur(140px);
      opacity: 0.45;
      pointer-events: none;
      z-index: -1;
    }

    .orb-one {
      top: -150px;
      left: -100px;
      background: radial-gradient(circle, rgba(183, 95, 58, 0.28) 0%, rgba(183, 95, 58, 0) 70%);
    }

    .content-wrapper {
      flex: 1;
      padding: 32px 0 60px;
      position: relative;
      z-index: 10;
    }

    @media (max-width: 768px) {
      .content-wrapper {
        padding: 20px 0 40px;
      }
    }
  `]
})
export class App {}
