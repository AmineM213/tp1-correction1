import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { formations, Formation } from '../../formations';

// --- Imports pour Angular Material / CDK ---
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule
  ],
  templateUrl: './inscription.html',
  styleUrls: ['./inscription.css']
})
export class Inscription implements OnInit {
  inscriptionForm!: FormGroup;
  formationsList: Formation[] = formations;
  provinces = ['Québec', 'Ontario', 'Colombie-Britannique', 'Alberta', 'Manitoba', 'Saskatchewan', 'Nouvelle-Écosse', 'Nouveau-Brunswick', 'Î.-P.-É.', 'Terre-Neuve-et-Labrador'];
  etats = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'Californie', 'Colorado', 'Connecticut', /* ...et tous les autres */ 'Wyoming'];

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.inscriptionForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2), Validators.pattern('^[^0-9]+$')]],
      prenom: ['', [Validators.required, Validators.minLength(2), Validators.pattern('^[^0-9]+$')]],
      courrielGroup: this.fb.group({
        courriel: ['', [Validators.required, Validators.email]],
        confirmCourriel: ['', [Validators.required]]
      }, { validators: this.matchCourrielValidator }),
      adresse: this.fb.group({
        pays: ['Canada', Validators.required],
        numCivique: ['', [Validators.required, Validators.pattern('^[0-9]+$')]],
        rue: ['', [Validators.required, Validators.minLength(10)]],
        ville: ['', [Validators.required, Validators.minLength(5)]],
        // Validateurs conditionnels
        province: [''], 
        codePostal: [''],
        etat: [''],
        zip: ['']
      }),
      formations: [[], Validators.required]
    });

    // Mettre à jour les validateurs d'adresse lors du changement de pays
    this.onPaysChange('Canada');
    this.inscriptionForm.get('adresse.pays')?.valueChanges.subscribe(pays => {
      this.onPaysChange(pays);
    });
  }

  // Validateur personnalisé pour la confirmation du courriel
  matchCourrielValidator(control: AbstractControl): ValidationErrors | null {
    const courriel = control.get('courriel');
    const confirm = control.get('confirmCourriel');
    if (courriel && confirm && courriel.value !== confirm.value) {
      return { courrielMismatch: true };
    }
    return null;
  }

  // Logique pour les validateurs d'adresse conditionnels
  onPaysChange(pays: string) {
    const adresse = this.inscriptionForm.get('adresse') as FormGroup;
    const province = adresse.get('province');
    const codePostal = adresse.get('codePostal');
    const etat = adresse.get('etat');
    const zip = adresse.get('zip');

    if (pays === 'Canada') {
      province?.setValidators([Validators.required]);
      codePostal?.setValidators([Validators.required, Validators.pattern('^[A-Za-z][0-9][A-Za-z] ?[0-9][A-Za-z][0-9]$')]);
      etat?.clearValidators();
      zip?.clearValidators();
    } else if (pays === 'États-Unis') {
      province?.clearValidators();
      codePostal?.clearValidators();
      etat?.setValidators([Validators.required]);
      zip?.setValidators([Validators.required, Validators.pattern('^[0-9]{5}$')]);
    }
    // Mettre à jour la validité
    province?.updateValueAndValidity();
    codePostal?.updateValueAndValidity();
    etat?.updateValueAndValidity();
    zip?.updateValueAndValidity();
  }

  // Méthodes getter pour un accès facile dans le template
  get courrielGroup() { return this.inscriptionForm.get('courrielGroup') as FormGroup; }
  get adresse() { return this.inscriptionForm.get('adresse') as FormGroup; }
  get pays() { return this.adresse.get('pays'); }

  onSubmit() {
    if (this.inscriptionForm.valid) {
      console.log('Formulaire valide et soumis !', this.inscriptionForm.value);
      alert('Inscription réussie ! (Voir console)');
    } else {
      console.log('Formulaire invalide.');
    }
  }
}