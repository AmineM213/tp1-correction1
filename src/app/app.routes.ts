import { Routes } from '@angular/router';

// Importer les anciens composants
import { Accueil } from './accueil/accueil';
import { Apropos } from './apropos/apropos';
import { ListeFormations } from './liste-formations/liste-formations';
import { DetailsFormation } from './details-formation/details-formation';
import { Contact } from './contact/contact';

// Importer les nouveaux composants
import { Inscription } from './pages/inscription/inscription';
import { Blog } from './pages/blog/blog';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  // Redirection de la racine vers 'accueil'
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },
  
  // Pages du TP1
  { path: 'accueil', component: Accueil },
  { path: 'apropos', component: Apropos },
  { path: 'formations', component: ListeFormations },
  { path: 'formations/:id', component: DetailsFormation }, // Route dynamique
  { path: 'contact', component: Contact },

  // Nouvelles pages du TP2
  { path: 'inscription', component: Inscription },
  { path: 'blog', component: Blog },

  // Page d'erreur 404 (doit être la dernière)
  { path: '**', component: NotFound }
];