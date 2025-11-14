import { Injectable } from '@angular/core';

export interface Formation { id: number; title: string; description: string; duration?: string }

@Injectable({ providedIn: 'root' })
export class FormationsService {
  private formations: Formation[] = [
    { id: 1, title: 'Développement Angular', description: 'Apprenez Angular de A à Z', duration: '3 jours' },
    { id: 2, title: 'TypeScript Avancé', description: 'Maîtrisez TypeScript', duration: '2 jours' },
    { id: 3, title: 'Node.js pour le web', description: 'Back-end avec Node.js', duration: '4 jours' }
  ];
  getAll(): Formation[] { return this.formations.slice(); }
  getById(id: number) { return this.formations.find(f => f.id === id); }
}
