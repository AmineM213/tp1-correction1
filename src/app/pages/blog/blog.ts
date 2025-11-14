import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card'; // CDK/Material
import { MatButtonModule } from '@angular/material/button'; // CDK/Material

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule],
  templateUrl: './blog.html',
  styleUrls: ['./blog.css']
})
export class Blog {
  // 6 articles de blog fictifs
  articles = [
    { 
      titre: 'Pourquoi Angular est un choix robuste pour les entreprises', 
      date: '2025-10-01', 
      image: 'assets/images/apropos.jpg',
      formationId: 5 // Développeur Angular
    },
    { 
      titre: 'Devenir Testeur Logiciel : Le guide complet', 
      date: '2025-09-28', 
      image: 'assets/images/apropos.jpg',
      formationId: 1 // Testeur Logiciel
    },
    { 
      titre: 'Les bases de l\'IA pour les débutants', 
      date: '2025-09-25', 
      image: 'assets/images/apropos.jpg',
      formationId: 2 // Intelligence Artificielle
    },
    { 
      titre: 'React vs Angular : Que choisir en 2026 ?', 
      date: '2025-09-22', 
      image: 'assets/images/apropos.jpg',
      formationId: 4 // Développeur React
    },
    { 
      titre: 'Créer un site WordPress de A à Z', 
      date: '2025-09-18', 
      image: 'assets/images/apropos.jpg',
      formationId: 3 // Développeur Wordpress
    },
    { 
      titre: 'Introduction à la Cybersécurité', 
      date: '2025-09-15', 
      image: 'assets/images/apropos.jpg',
      formationId: 8 // Cybersécurité
    }
  ];
}