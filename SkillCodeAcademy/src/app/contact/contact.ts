import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  imports: [],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
submitted = false;

  onSubmit(event: Event) {
    event.preventDefault(); // empêche le rechargement de la page
    this.submitted = true;
  }
}
