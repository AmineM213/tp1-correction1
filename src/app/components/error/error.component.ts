import { Component } from '@angular/core';

@Component({
  selector: 'app-error',
  template: `
    <div class="error-container">
      <mat-card>
        <mat-card-title>Page non trouvée (404)</mat-card-title>
        <mat-card-content>
          <p>La page demandée est introuvable.</p>
          <button mat-raised-button color="primary" routerLink="/">Retour à l'accueil</button>
        </mat-card-content>
      </mat-card>
    </div>
  `
})
export class ErrorComponent { }
