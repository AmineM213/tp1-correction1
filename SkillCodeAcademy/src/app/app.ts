import { Component } from '@angular/core';
import { Accueil } from './accueil/accueil';
import { Contact } from './contact/contact';
import { Apropos } from './apropos/apropos';
import { ListeFormations } from './liste-formations/liste-formations';
import { DetailsFormation } from './details-formation/details-formation';
import { NavigationEvent, Vue } from './models';
import { Formation } from './formations';
@Component({
  selector: 'app-root',
  imports: [Accueil, Contact, Apropos, ListeFormations, DetailsFormation],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
  vue: Vue = 'accueil';
  formationSelectionnee!: Formation;

  changerVue(nouvelleVue: Vue) {
    this.vue = nouvelleVue;
  }

  changerVueDetails(event: NavigationEvent) {
    this.vue = event.vue;

    if (event.formation) {
      this.formationSelectionnee = event.formation;
    }
  }

}