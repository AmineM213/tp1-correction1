export interface Formation {
  id: number;
  nom: string;
  description: string;
  cours: string[];
  etapes: string[];
  competences: string[];
}

export const formations: Formation[] = [
  {
    id: 1,
    nom: "Testeur Logiciel",
    description: "Formation complète pour apprendre à tester des logiciels manuellement et automatiquement.",
    cours: [
      "Introduction aux tests logiciels",
      "Techniques de test manuel",
      "Automatisation avec Selenium",
      "Rapports et documentation des tests"
    ],
    etapes: [
      "Suivre les modules de formation",
      "Compléter les exercices pratiques",
      "Réaliser un projet de test logiciel"
    ],
    competences: [
      "Rédaction de plans de test",
      "Exécution de cas de test",
      "Automatisation des tests",
      "Analyse et communication des résultats"
    ]
  },
  {
    id: 2,
    nom: "Intelligence Artificielle",
    description: "Apprendre les bases et les techniques avancées de l'IA et du Machine Learning.",
    cours: [
      "Introduction à l'IA",
      "Bases du Machine Learning",
      "Apprentissage supervisé et non supervisé",
      "Réseaux de neurones et Deep Learning"
    ],
    etapes: [
      "Suivre les cours théoriques",
      "Compléter des notebooks Python",
      "Réaliser un mini-projet IA"
    ],
    competences: [
      "Utilisation de bibliothèques ML (TensorFlow, Scikit-Learn)",
      "Création et entraînement de modèles",
      "Analyse et interprétation des résultats"
    ]
  },
  {
    id: 3,
    nom: "Développeur Wordpress",
    description: "Apprendre à créer, configurer et personnaliser des sites web avec WordPress.",
    cours: [
      "Introduction à WordPress",
      "Gestion des thèmes et plugins",
      "Personnalisation avec CSS et PHP",
      "Mise en ligne et sécurité"
    ],
    etapes: [
      "Installer et configurer un site WordPress",
      "Apprendre à gérer le contenu",
      "Créer un site personnalisé complet"
    ],
    competences: [
      "Création de sites WordPress",
      "Gestion de plugins et thèmes",
      "Optimisation de sites web",
      "Notions de sécurité web"
    ]
  },
  {
    id: 4,
    nom: "Développeur React",
    description: "Maîtriser le développement d'applications web modernes avec React.",
    cours: [
      "Introduction à React",
      "JSX et composants",
      "Gestion d'état avec Hooks",
      "Intégration avec une API REST"
    ],
    etapes: [
      "Créer des composants React",
      "Apprendre à gérer l'état",
      "Construire une application complète"
    ],
    competences: [
      "Développement en React",
      "Utilisation des Hooks",
      "Connexion avec une API",
      "Bonnes pratiques de développement"
    ]
  },
  {
    id: 5,
    nom: "Développeur Angular",
    description: "Développer des applications web robustes et maintenables avec Angular.",
    cours: [
      "Introduction à Angular",
      "TypeScript avancé",
      "Routing et formulaires",
      "Services et consommation d'API"
    ],
    etapes: [
      "Apprendre les bases d'Angular",
      "Développer des composants et formulaires",
      "Créer une application finale complète"
    ],
    competences: [
      "Développement Angular",
      "Création de composants",
      "Gestion du routing et des formulaires",
      "Connexion à une API REST"
    ]
  },
  {
    id: 6,
    nom: "Développeur .NET",
    description: "Apprendre à concevoir des applications web et API avec .NET et C#.",
    cours: [
      "Introduction à .NET et C#",
      "Architecture MVC",
      "Entity Framework Core",
      "Déploiement d'une application web"
    ],
    etapes: [
      "Créer un projet .NET",
      "Mettre en place une base de données avec EF Core",
      "Développer et publier une application MVC"
    ],
    competences: [
      "Programmation en C#",
      "Utilisation d'Entity Framework",
      "Création d'API REST",
      "Déploiement sur IIS ou Azure"
    ]
  },
  {
    id: 7,
    nom: "Développeur Full Stack JavaScript",
    description: "Maîtriser le développement complet d'applications web avec Node.js, Express et React.",
    cours: [
      "JavaScript avancé",
      "Back-end avec Node.js et Express",
      "Front-end avec React",
      "Gestion de base de données avec MongoDB"
    ],
    etapes: [
      "Apprendre les bases du back-end",
      "Créer une API REST",
      "Connecter l'API à un front-end React"
    ],
    competences: [
      "Développement full stack",
      "Création et consommation d'API",
      "Utilisation de MongoDB",
      "Gestion de projets web"
    ]
  },
  {
    id: 8,
    nom: "Cybersécurité",
    description: "Découvrir les principes de la sécurité informatique et les techniques de protection des systèmes.",
    cours: [
      "Introduction à la cybersécurité",
      "Cryptographie de base",
      "Sécurité réseau",
      "Audit et prévention des attaques"
    ],
    etapes: [
      "Étudier les menaces et vulnérabilités",
      "Mettre en place des mesures de sécurité",
      "Réaliser un mini audit de sécurité"
    ],
    competences: [
      "Connaissance des menaces",
      "Analyse de vulnérabilités",
      "Mise en place de pare-feu et protocoles sécurisés",
      "Sensibilisation à la sécurité"
    ]
  },
  {
    id: 9,
    nom: "Développeur Mobile Flutter",
    description: "Apprendre à créer des applications mobiles multiplateformes avec Flutter et Dart.",
    cours: [
      "Introduction à Flutter",
      "Découverte du langage Dart",
      "Création d'interfaces réactives",
      "Connexion à une API et persistance de données"
    ],
    etapes: [
      "Installer et configurer Flutter",
      "Créer une première application mobile",
      "Déployer sur Android et iOS"
    ],
    competences: [
      "Développement mobile",
      "Utilisation de widgets Flutter",
      "Connexion API REST",
      "Gestion de l'état avec Provider ou Bloc"
    ]
  },
  {
    id: 10,
    nom: "Data Analyst",
    description: "Apprendre à manipuler, analyser et visualiser les données efficacement.",
    cours: [
      "Introduction à l'analyse de données",
      "Python pour la data science",
      "Analyse avec Pandas et NumPy",
      "Visualisation avec Matplotlib et Power BI"
    ],
    etapes: [
      "Collecter et nettoyer des données",
      "Effectuer des analyses statistiques",
      "Créer un tableau de bord interactif"
    ],
    competences: [
      "Manipulation de données",
      "Analyse statistique",
      "Création de visualisations",
      "Utilisation d'outils BI"
    ]
  },
  {
    id: 11,
    nom: "Cloud & DevOps",
    description: "Apprendre à déployer, automatiser et superviser des applications dans le cloud.",
    cours: [
      "Introduction au Cloud Computing",
      "AWS, Azure et Google Cloud",
      "CI/CD avec Jenkins et GitHub Actions",
      "Conteneurisation avec Docker et Kubernetes"
    ],
    etapes: [
      "Créer une infrastructure cloud",
      "Mettre en place un pipeline CI/CD",
      "Déployer une application conteneurisée"
    ],
    competences: [
      "Utilisation des services cloud (AWS, Azure, GCP)",
      "Automatisation du déploiement",
      "Conteneurisation avec Docker",
      "Orchestration avec Kubernetes"
    ]
  },
  {
    id: 12,
    nom: "UX/UI Design",
    description: "Découvrir les principes de conception d'interfaces centrées sur l'utilisateur.",
    cours: [
      "Introduction à l'UX et à l'UI",
      "Recherche utilisateur et personas",
      "Wireframing et prototypage avec Figma",
      "Tests utilisateurs et amélioration continue"
    ],
    etapes: [
      "Analyser les besoins utilisateurs",
      "Créer des maquettes interactives",
      "Présenter un design final cohérent"
    ],
    competences: [
      "Création de maquettes UX/UI",
      "Utilisation de Figma et Adobe XD",
      "Design centré utilisateur",
      "Tests et validation de prototypes"
    ]
  }
];