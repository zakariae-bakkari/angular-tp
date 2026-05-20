import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  email = '';
  password = '';
  erreur = '';

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

  connecter(): void {
    if (!this.email || !this.password) {
      this.erreur = 'Veuillez saisir votre adresse email et votre mot de passe.';
      return;
    }

    this.erreur = '';
    // Simulates authentication with the submitted email
    this.authService.connecter(this.email);

    // Programmatically navigate to the guarded /admin section
    this.router.navigate(['/admin']);
  }

  annuler(): void {
    console.log('❌ Authentification annulée par l\'utilisateur.');
    this.router.navigate(['/accueil']);
  }
}
