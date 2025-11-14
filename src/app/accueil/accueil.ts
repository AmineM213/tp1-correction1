import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // Importer RouterLink

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [RouterLink], // Ajouter RouterLink
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  // @Output() navigation = new EventEmitter<Vue>(); // <- Supprimé
  nomSite = 'SkillCode Academy';
  slogan = 'Apprenez. Pratiquez. Progressez.';

  // changerVue() { ... } // <- Supprimé
}