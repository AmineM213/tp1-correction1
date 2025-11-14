import { Injectable } from '@angular/core';

export interface BlogArticle { id: number; title: string; excerpt: string; imageUrl: string; date: string; formationId: number }

@Injectable({ providedIn: 'root' })
export class BlogService {
  private articles: BlogArticle[] = [
    { id:1, title:'Pourquoi apprendre Angular ?', excerpt:'Angular est un framework moderne...', imageUrl:'assets/images/blog1.jpg', date:'2025-09-01', formationId:1 },
    { id:2, title:'TypeScript : bonnes pratiques', excerpt:'Type safety and more...', imageUrl:'assets/images/blog2.jpg', date:'2025-08-15', formationId:2 },
    { id:3, title:'Construire une API avec Node', excerpt:'Créer des APIs REST performantes...', imageUrl:'assets/images/blog3.jpg', date:'2025-07-10', formationId:3 }
  ];
  getAll() { return this.articles.slice(); }
  getById(id: number) { return this.articles.find(a => a.id === id); }
}
