
import { Project, Experience, Skill, Education, Service } from './types';

export const DEV_NAME = "Jordan";
export const DEV_ROLE = "Développeur Full-Stack";
export const DEV_BIO = "Pour moi, développer, c’est bien plus qu’écrire du code : c’est résoudre des problèmes, créer des expériences et donner vie à des idées. J’interviens sur l’ensemble du cycle de vie des projets, de l’analyse des besoins à la mise en production, avec une attention particulière à la qualité, à la performance et à l’impact du produit final.";

export const RESUME_URL = "https://res.cloudinary.com/doybcpdnk/image/upload/v1764761666/CV_de_Winiga-Jordane_REMA_xhwpmj.pdf";

export const SKILLS: Skill[] = [
  {
    category: "Frontend & Mobile",
    items: [
      { name: "Angular / React", description: "Développement d'interfaces SPA modernes et dynamiques." },
      { name: "Flutter", description: "Création d'applications mobiles cross-platform performantes." },
      { name: "Tailwind CSS / Bootstrap", description: "Intégration responsive et design systems." },
      { name: "HTML / CSS", description: "Maîtrise des fondamentaux du web sémantique." }
    ]
  },
  {
    category: "Backend",
    items: [
      { name: "Spring Boot", description: "APIs robustes et architectures microservices en Java." },
      { name: "NestJS", description: "Backend modulaire et scalable avec TypeScript." },
      { name: "Laravel / Symfony", description: "Frameworks PHP puissants pour applications complexes." },
      { name: "Sécurité API", description: "Implémentation de JWT et OAuth2." }
    ]
  },
  {
    category: "Data & Outils",
    items: [
      { name: "SQL & NoSQL", description: "MySQL, PostgreSQL, MongoDB pour la gestion de données." },
      { name: "CMS", description: "Expertise WordPress et intégration Shopify API." },
      { name: "Git / GitHub", description: "Versionning et collaboration en équipe." },
      { name: "Gestion de Projet", description: "Méthodologies agiles et suivi rigoureux." }
    ]
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Développement Web Full Stack",
    description: "Conception de sites vitrines, e-commerce et applications web complexes sur mesure.",
    iconName: "web",
    features: ["SPA modernes (React/Angular)", "CMS (WordPress, Shopify)", "Intégration Responsive", "SEO Technique"]
  },
  {
    id: 2,
    title: "Architecture Backend & API",
    description: "Création de serveurs robustes et sécurisés pour alimenter vos applications.",
    iconName: "backend",
    features: ["API RESTful performantes", "Microservices (Spring Boot)", "Sécurité (JWT, OAuth2)", "Gestion de bases de données"]
  },
  {
    id: 3,
    title: "Développement Mobile",
    description: "Applications natives et cross-platform pour iOS et Android.",
    iconName: "mobile",
    features: ["Applications Flutter", "Interfaces fluides", "Notifications push", "Mode hors-ligne"]
  },
  {
    id: 4,
    title: "Consulting & Gestion de Projet",
    description: "Accompagnement technique de la conception au déploiement.",
    iconName: "consulting",
    features: ["Analyse des besoins", "Modélisation (UML/Merise)", "Méthodes Agiles", "Audit de code"]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "Développeur Web",
    company: "Bold Agence",
    period: "Oct 2023 - Présent",
    description: [
      "Développement de sites WordPress et intégration de fonctionnalités avancées.",
      "Conception et développement d’APIs robustes (Spring Boot).",
      "Optimisation des performances backend et modélisation de bases de données."
    ]
  },
  {
    id: 2,
    role: "Développeur Web",
    company: "Stradmob Agency",
    period: "Févr 2023 - Mars 2024",
    description: [
      "Développement de sites e-commerce/vitrines (WordPress, Laravel).",
      "Implémentation d’un système de recommandation de formules d’abonnement.",
      "Optimisation des performances et sécurisation des plateformes."
    ]
  },
  {
    id: 3,
    role: "Développeur Backend",
    company: "Digiplanit",
    period: "Oct 2022",
    description: [
      "Mise en place d’une API Symfony pour un projet de suivi de chantier.",
      "Permettre aux entreprises de construction d'assurer un suivi détaillé des travaux."
    ]
  },
  {
    id: 4,
    role: "Chef de projet - Backend",
    company: "AMEMBA",
    period: "Avr 2022 - Août 2022",
    description: [
      "Développement d’un site institutionnel et back-office en Symfony.",
      "Mise en place d’un système d’authentification sécurisé.",
      "Gestion du cycle de vie du projet : modélisation, dev, tests, déploiement."
    ]
  },
  {
    id: 5,
    role: "Développeur Backend",
    company: "LINK BRAND YOU",
    period: "Août 2022",
    description: [
      "Développement et maintenance de solution web sur mesure (Symfony).",
      "Conception BDD et intégration d'APIs tierces."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    id: 1,
    degree: "Master CDSD",
    school: "Digital Campus - ISM Dakar",
    period: "Oct 2022 - Déc 2024",
    description: "Concepteur et Développeur de Solutions Digitales. Conception logicielle, gestion de projets et architectures complexes."
  },
  {
    id: 2,
    degree: "Licence Informatique",
    school: "INU Champollion (Délocalisé)",
    period: "Oct 2020 - Juil 2022",
    description: "Parcours renforçant la pensée algorithmique, la modélisation système et l'analyse de données."
  },
  {
    id: 3,
    degree: "Licence Génie Logiciel",
    school: "Ecole d'Ingénieurs - ISM Dakar",
    period: "Sept 2019 - Juin 2022",
    description: "Génie Logiciel, Réseaux et Systèmes. Administration système et bases de données."
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Gestion de Produits",
    description: "Application web complète pour la gestion de produits avec authentification sécurisée et rôles.",
    long_description: "Développement d’une application web complète pour la gestion de produits. Ce système centralise la gestion des stocks et des accès utilisateurs avec une attention particulière portée à la sécurité et à la scalabilité.",
    features: [
      "Authentification sécurisée via JWT",
      "Système d’autorisation basé sur les rôles (RBAC)",
      "Gestion des erreurs et des réponses HTTP centralisée",
      "Envoi d'emails via Gmail SMTP",
      "Upload d'images via Cloudinary"
    ],
    technologies: ["Angular", "Spring Boot", "PostgreSQL", "JWT", "Cloudinary"],
    imageUrl: "https://picsum.photos/600/400?random=1",
    repoUrl: "#",
    demoUrl: "#"
  },
  {
    id: 2,
    title: "App Mobile Gestion Dettes",
    description: "Application mobile permettant aux commerçants de gérer efficacement les crédits clients.",
    long_description: "Développement d’une application mobile intuitive dédiée aux commerçants pour le suivi des créances. L'application offre une vue d'ensemble sur la santé financière de l'activité.",
    features: [
      "Gestion des crédits clients en temps réel",
      "Tableau de bord de suivi des dettes",
      "Génération de rapports financiers",
      "Synchronisation Cloud via Firebase"
    ],
    technologies: ["Flutter", "Spring Boot", "Firebase", "Cloudinary"],
    imageUrl: "https://picsum.photos/600/400?random=2",
    repoUrl: "#"
  },
  {
    id: 3,
    title: "API Finances (NestJS)",
    description: "API REST performante pour la gestion des finances personnelles et professionnelles.",
    long_description: "Développement d'une API REST backend structurée et maintenable pour gérer des flux financiers complexes. L'architecture met l'accent sur la validation des données et la séparation des responsabilités.",
    features: [
      "Authentification sécurisée via JWT",
      "Utilisation avancée des Pipes pour la validation",
      "Implémentation d’Interceptors pour le format de réponse",
      "Filters personnalisés pour la gestion des erreurs",
      "Architecture modulaire scalable"
    ],
    technologies: ["NestJS", "TypeScript", "PostgreSQL", "Class-Validator"],
    imageUrl: "https://picsum.photos/600/400?random=3",
    repoUrl: "#"
  },
  {
    id: 4,
    title: "Intégration Shopify API",
    description: "Connecteur de synchronisation de données entre ERP et Shopify.",
    long_description: "Développement d'un middleware de synchronisation connectant une plateforme e-commerce Shopify à des outils métiers internes. Le système assure la cohérence des stocks et des commandes en temps réel.",
    features: [
      "Connexion via Shopify Admin API (REST)",
      "Gestion dynamique des produits, commandes et stocks",
      "Synchronisation bidirectionnelle automatisée",
      "Gestion des webhooks"
    ],
    technologies: ["Spring Boot", "Shopify API", "REST", "Java"],
    imageUrl: "https://picsum.photos/600/400?random=4",
    demoUrl: "#"
  },
  {
    id: 5,
    title: "Moteur de Recommandation",
    description: "Système intelligent pour la recommandation de formules d'abonnement.",
    long_description: "Conception et implémentation d’un moteur de recommandation permettant aux utilisateurs de sélectionner l’offre la plus adaptée à leurs besoins à partir de critères dynamiques.",
    features: [
      "Algorithme de filtrage personnalisé",
      "Interface utilisateur fluide pour la sélection",
      "Optimisation des requêtes de base de données",
      "Intégration transparente au site existant"
    ],
    technologies: ["Laravel", "MySQL", "PHP", "JavaScript"],
    imageUrl: "https://picsum.photos/600/400?random=5",
    repoUrl: "#"
  }
];

export const SOCIAL_LINKS = {
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  twitter: "https://twitter.com",
  email: "winigajordan@gmail.com",
  phone: "+221 77 257 02 06"
};
