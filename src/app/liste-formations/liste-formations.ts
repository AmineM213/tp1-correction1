import { Component } from '@angular/core';
import { Router } from '@angular/router'; // Importer Router
import { Formation, formations } from '../formations';
import { CommonModule } from '@angular/common'; // Importer CommonModule

@Component({
  selector: 'app-liste-formations',
  standalone: true,
  imports: [CommonModule], // Ajouter CommonModule pour @for
  templateUrl: './liste-formations.html',
  styleUrl: './liste-formations.css',
})
export class ListeFormations {
  formations: Formation[] = formations;
  // estSelectionne: boolean = false; // <- Supprimé
  // formationSelectionnee!: Formation; // <- Supprimé
  // @Output() navigation = ...; // <- Supprimé

  // Injecter le Router
  constructor(private router: Router) {}
  
  // changerVue() { ... } // <- Supprimé
  
  voirDetails(formation: Formation) {
    // Naviguer par programmation vers la page de détails
    this.router.navigate(['/formations', formation.id]);
  }
}