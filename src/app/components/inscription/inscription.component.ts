import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-inscription',
  templateUrl: './inscription.component.html',
  styleUrls: ['./inscription.component.css']
})
export class InscriptionComponent implements OnInit {
  inscriptionForm!: FormGroup;
  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.inscriptionForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/^[^0-9]+$/)]],
      prenom: ['', [Validators.required, Validators.minLength(2), Validators.pattern(/^[^0-9]+$/)]],
      courriel: ['', [Validators.required, Validators.email]],
      confirmerCourriel: ['', [Validators.required]],
      adresse: this.fb.group({
        noCivique: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
        rue: ['', [Validators.required, Validators.minLength(10)]],
        ville: ['', [Validators.required, Validators.minLength(5)]],
        pays: ['Canada', Validators.required],
        province: [''],
        codePostal: [''],
        etat: [''],
        zip: ['']
      }),
      formationsChoisies: [[], Validators.required]
    });
  }

  onSubmit() {
    if (this.inscriptionForm.invalid) {
      this.inscriptionForm.markAllAsTouched();
      return;
    }
    console.log('Inscription', this.inscriptionForm.value);
    alert('Inscription envoyée');
    this.inscriptionForm.reset({ adresse: { pays: 'Canada' }, formationsChoisies: [] });
  }
}
