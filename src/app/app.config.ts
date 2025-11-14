import { ApplicationConfig, provideZoneChangeDetection, importProvidersFrom } from '@angular/core'; // 1. Importer importProvidersFrom
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideAnimations } from '@angular/platform-browser/animations';

// 2. Importer le *module* de formulaires au lieu de la fonction 'provide'
import { ReactiveFormsModule } from '@angular/forms'; 

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideAnimations(),
    
    // 3. Utiliser importProvidersFrom pour fournir le module
    importProvidersFrom(ReactiveFormsModule)
  ]
};