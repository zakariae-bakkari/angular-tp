import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Footer } from "./footer/footer";
import { Salutation } from './salutation/salutation';
import { AppComponent } from './app-component/app-component';
import { Profil } from './profil/profil';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Footer, Salutation, AppComponent, Profil],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular-project');
}
