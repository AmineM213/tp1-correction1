import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Formation } from '../formations';
import { CommonModule } from '@angular/common';
import { Vue } from '../models';

@Component({
  selector: 'app-details-formation',
  imports: [CommonModule],
  templateUrl: './details-formation.html',
  styleUrl: './details-formation.css',
})
export class DetailsFormation {
  @Input() formation!: Formation;
  @Output() navigation = new EventEmitter<Vue>();

  changerVue() {
    this.navigation.emit('listeFormations');
  }
}
