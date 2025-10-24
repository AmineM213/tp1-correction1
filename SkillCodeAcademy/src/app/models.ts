import { Formation } from "./formations";

export type Vue = 'accueil' | 'apropos' | 'contact' | 'listeFormations' | 'detailsFormation';

export interface NavigationEvent {
  vue: Vue;
  formation?: Formation;
}
