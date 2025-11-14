import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router'; // Imports corrigés

@Component({
  selector: 'app-root',
  standalone: true, // Assurez-vous que c'est bien standalone
  imports: [
    RouterOutlet, // <- Pour afficher les pages
    RouterLink    // <- Pour la navigation dans le template
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  // Toute l'ancienne logique de gestion de 'vue' et 'formationSelectionnee' est supprimée.
  // Le routeur s'en occupe.
}