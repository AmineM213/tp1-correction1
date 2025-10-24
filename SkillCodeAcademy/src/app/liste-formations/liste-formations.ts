import { Component, EventEmitter, Output } from '@angular/core';
import { Formation, formations } from '../formations';
import { NavigationEvent } from '../models';


@Component({
  selector: 'app-liste-formations',
  imports: [],
  templateUrl: './liste-formations.html',
  styleUrl: './liste-formations.css',
})
export class ListeFormations {
  formations: Formation[] = formations;
  estSelectionne: boolean = false;
  formationSelectionnee!: Formation;
  @Output() navigation = new EventEmitter<NavigationEvent>();


  changerVue() {
    this.navigation.emit({ vue: 'detailsFormation', formation: this.formationSelectionnee });
  }
  
  voirDetails(formation: Formation) {
    this.estSelectionne = true;
    this.formationSelectionnee = formation;
    this.changerVue();
  }
}
