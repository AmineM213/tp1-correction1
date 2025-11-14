import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WelcomeComponent } from './components/welcome/welcome.component';
import { AproposComponent } from './components/apropos/apropos.component';
import { FormationsListComponent } from './components/formations-list/formations-list.component';
import { FormationDetailComponent } from './components/formation-detail/formation-detail.component';
import { ContactComponent } from './components/contact/contact.component';
import { InscriptionComponent } from './components/inscription/inscription.component';
import { BlogComponent } from './components/blog/blog.component';
import { ErrorComponent } from './components/error/error.component';

const routes: Routes = [
  { path: '', component: WelcomeComponent },
  { path: 'apropos', component: AproposComponent },
  { path: 'formations', component: FormationsListComponent },
  { path: 'formations/:id', component: FormationDetailComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'inscription', component: InscriptionComponent },
  { path: 'blog', component: BlogComponent },
  { path: '**', component: ErrorComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
