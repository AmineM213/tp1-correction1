import { Component, EventEmitter, Output } from '@angular/core';
import { Vue } from '../models';
@Component({
  selector: 'app-accueil',
  imports: [],
  templateUrl: './accueil.html',
  styleUrl: './accueil.css',
})
export class Accueil {
  @Output() navigation = new EventEmitter<Vue>();
  nomSite = 'SkillCode Academy';
  slogan = 'Apprenez. Pratiquez. Progressez.';

  changerVue() {
    this.navigation.emit('listeFormations');
  }
}
