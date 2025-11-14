import { Component, OnInit } from '@angular/core'; // Importer OnInit
import { Formation, formations } from '../formations';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router'; // Importer le routeur

@Component({
  selector: 'app-details-formation',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './details-formation.html',
  styleUrl: './details-formation.css',
})
export class DetailsFormation implements OnInit {
  // @Input() formation!: Formation; // <- Supprimé
  formation: Formation | undefined; // La formation peut être indéfinie au début
  
  // @Output() navigation = ...; // <- Supprimé

  constructor(
    private route: ActivatedRoute, // Pour lire l'URL
    private router: Router // Pour naviguer
  ) {}

  ngOnInit() {
    // Récupérer le paramètre 'id' de l'URL
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      const id = +idParam; // Convertir en nombre
      this.formation = formations.find(f => f.id === id);
    }
    
    // Si aucune formation n'est trouvée, rediriger
    if (!this.formation) {
      this.router.navigate(['/not-found']); // Redirige vers la page 404
    }
  }

  // Renommé pour plus de clarté
  retourListe() {
    this.router.navigate(['/formations']);
  }
}