# Site web de formation en ligne

Au cours de cette session, vous allez développer un site web de formation en ligne. Les travaux pratiques (TP) ajouteront ou modifieront des fonctionnalités au fil de la session pour enrichir le site avec des éléments dynamiques et avancés.

Dans ce premier TP, vous construirez la base de votre application. À ce stade, certaines fonctionnalités (comme la persistance des données ou l’authentification réelle) ne sont pas exigées. Référez-vous à ce document pour comprendre précisément les exigences.

> [!danger] Vous ne devez pas utiliser le **routing Angular** (`RouterModule`).  
> La navigation entre les différentes vues doit être simulée à l’aide de directives Angular (`@if`, `@switch`, etc.).  
> Lorsque l’utilisateur clique sur un bouton/menu, la variable de l’application change et la vue correspondante est affichée.  
> Exemple : si `vue = 'formations'`, alors la page liste des formations doit s’afficher.

---

## Concepts de l'application

Vous allez construire une application Angular représentant une plateforme de formation en ligne.  
Cette application doit comporter plusieurs pages (ou vues) accessibles à l’utilisateur :

- Une **page de bienvenue** présentant la plateforme et son objectif.
- Une **page À propos** donnant des informations sur l’organisme, la mission et la vision.
- Une **page Liste des formations** affichant toutes les formations offertes (ex. : Testeur Logiciel, Intelligence Artificielle, Développeur Wordpress, Développeur React, Développeur Angular).
- Une **page Détails de formation** (affichée en cliquant sur une formation de la liste), contenant :
  - La liste des cours inclus
  - Les étapes à compléter pour terminer la formation
  - Les compétences développées
- Une **page Contact** permettant à un utilisateur de soumettre un message via un formulaire.

L’application doit être **responsive** et offrir une expérience agréable sur **tous types d’écrans** (ordinateurs, tablettes, mobiles).

---

## Consignes du travail
* Le travail est à réaliser individuellement.
* Ce travail compte pour **15% de la note finale**.
* La date de remise est le **Dimanche 5 octobre 2025**.

---
## Directives de remise
* Le travail doit être remis par commit dans le projet **Github Classroom** (*aucune autre méthode de remise ne sera acceptée*).
* Tout retard dans la remise entraînera une **pénalité de 10 % par jour de retard** jusqu’à concurrence de *5 jours*. Après cette date, la note zéro sera attribuée.
* Écrivez votre **nom**, votre **matricule** ainsi que le **numéro de votre groupe** dans un fichier nommé **README.md** à la racine de votre projet.
  - Groupe 1 : Mardi et jeudi
  - Groupe 2 : Lundi et jeudi

- Dans ce même fichier  **README.md**, écrivez une courte documentation de votre projet incluant :
  - Les étapes pour installer et lancer votre application.
  - Une courte description des fonctionnalités implémentées.
  - Toute information pertinente pour comprendre votre travail.
---
## Contexte

Ce premier TP consiste à mettre en place un site de base avec Angular, TypeScript, CSS et Bootstrap.  

Vous devez fournir :  
- Un **menu de navigation** (barre de navigation Bootstrap).  
- Les **pages demandées** (Bienvenue, À propos, Liste des formations, Détails d’une formation, Contact).  
- Une présentation soignée avec **Bootstrap 5** et du **CSS personnalisé**.  
- Des éléments dynamiques à l’aide de **string interpolation** et **attribute binding**.  
- Une **navigation simulée** :  
  - La variable `vue` dans le composant principal contrôle la page affichée.  
  - Exemple : `vue = 'contact'` -> la page contact s’affiche.  

---

## Livrable

- Projet Angular remis dans GitHub Classroom.  
- Répertoire `mockup` avec les pages statiques créées avec Bootstrap (avant intégration dans Angular).  

---

# Design du site

Aucun design spécifique n’est imposé. Votre site doit être **attrayant, professionnel et responsive**.  

---

## Exigences conceptuelles

- Vous devez utiliser **Bootstrap 5.0**.  
- Les pages doivent être servies par Angular.  
- Vous devez d’abord créer vos pages statiques avec Bootstrap, puis intégrer ces pages dans Angular sous forme de composants.  
- Inclure un répertoire `mockup` avec les pages statiques Bootstrap.  
- La navigation entre les vues doit être faite avec `@if` et non avec le **Router Angular**.  

---

## Pages à développer

### Page de bienvenue
- Présenter le nom et le slogan de la plateforme.  
- Contenir un bouton qui redirige vers la liste des formations (via `@if`).  

### Page À propos
- Présenter l’organisme de formation.  
- Ajouter une image ou une illustration représentative.  

### Page Liste des formations
- Présenter les formations offertes sous forme de cartes Bootstrap :  
  - Testeur Logiciel  
  - Intelligence Artificielle  
  - Développeur Wordpress  
  - Développeur React  
  - Développeur Angular  
- Chaque carte doit contenir :  
  - Le nom de la formation  
  - Une courte description  
  - Un bouton "Voir détails" qui affiche la **page détails de la formation sélectionnée** (via `@if`).  

### Page Détails d’une formation
- Lorsqu’une formation est sélectionnée, afficher :  
  - **La liste des cours inclus**  
  - **Les étapes à compléter**  
  - **Les compétences développées**  
- Exemple (Développeur Angular) :  
  - Cours inclus : Introduction à Angular, TypeScript avancé, Routing et formulaires, Services et API  
  - Étapes : suivre tous les cours, compléter les exercices, réaliser un projet final  
  - Compétences : Développement d’applications Angular, intégration API REST, bonnes pratiques de design  

> Dans le fichier **formations.ts** vous trouverez une liste de formations que vous devez utiliser pour afficher la liste des formations et les détails de chaque formation.

### Page Contact
- Formulaire avec :  
  - Nom  
  - Courriel  
  - Message  
- Validation de base (bouton désactivé tant que les champs ne sont pas remplis).  
- Le formulaire n’a pas besoin d’envoyer les données à un serveur (simulation uniquement).  

---

## Critères d’évaluation

| Critère                                             | Note parfaite (100%)                                                               | Note moyenne (50-75%)                                                | Note insuffisante (0-49%)                     | Pondération |
| --------------------------------------------------- | ---------------------------------------------------------------------------------- | -------------------------------------------------------------------- | --------------------------------------------- | ----------- |
| **Structure du projet Angular**                     | Projet bien structuré, intégration correcte de Bootstrap et Angular                | Quelques erreurs mineures dans la structure                           | Projet mal structuré ou non fonctionnel        | 10%         |
| **Navigation simulée avec `@if`**                 | Navigation fonctionnelle, logique claire et variables bien gérées                  | Navigation présente mais avec erreurs ou mauvaise gestion des états   | Navigation absente ou incorrecte               | 15%         |
| **Page de bienvenue**                               | Attrayante, slogan clair, bouton fonctionnel                                       | Présente mais design simple                                           | Absente ou trop basique                        | 10%          |
| **Page À propos**                                   | Informations complètes et bien présentées                                          | Contenu présent mais peu travaillé                                    | Absente ou très incomplète                     | 10%         |
| **Page liste des formations**                       | Présentation claire en cartes/tableau, contenu complet et responsive               | Présentation correcte mais incomplète                                 | Absente ou incorrecte                          | 20%         |
| **Page détails de formation**                       | Informations complètes (cours, étapes, compétences) et bien présentées             | Informations présentes mais partielles ou peu détaillées              | Absente ou incorrecte                          | 20%         |
| **Page de contact**                                 | Formulaire fonctionnel avec validations de base, responsive et esthétique          | Formulaire fonctionnel mais basique                                   | Formulaire absent ou non fonctionnel           | 10%         |
| **String interpolation et Attribute binding**       | Utilisés correctement au moins une fois chacun                                     | Utilisés partiellement ou de manière incorrecte                       | Non utilisés                                   | 10%          |
| **Réactivité du site (Responsive)**                 | Site totalement responsive sur plusieurs tailles d’écran                           | Quelques problèmes d’affichage                                        | Non responsive                                 | 10%          |
| **Qualité du code et respect des bonnes pratiques** | Code propre, structuré, commenté et respectant les standards Angular               | Code fonctionnel mais avec erreurs mineures                           | Code désorganisé, non fonctionnel              | 5%          |

---

## Résultat attendu

À la fin du TP, vous devez obtenir un site Angular **fonctionnel, responsive et attrayant**, permettant :  
- La navigation entre les différentes pages (Bienvenue, À propos, Liste des formations, Détails d’une formation, Contact) **via `@if`**.  
- Une **page dynamique** affichant les détails d’une formation sélectionnée.  
- Une utilisation de **string interpolation** et **attribute binding**.  
- Une **intégration réussie de Bootstrap 5 et CSS personnalisé**.  
- Un rendu professionnel et adapté à différents écrans.  