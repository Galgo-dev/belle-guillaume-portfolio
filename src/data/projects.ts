export interface Project {
    /** Identifiant dans l'adresse de la page de détail : /webSite/<slug>. */
    slug: string;
    /** Doit être identique au `project` d'un groupe de data/schemas.ts pour afficher ses schémas sur la page de détail. */
    title: string;
    /** Cadre du projet : équipe, année… affiché sous le titre. */
    context?: string;
    /** Résumé affiché sur la carte. */
    description: string;
    /** Description complète de la page de détail, un paragraphe par élément. Sans elle, le résumé est repris. */
    details?: string[];
    technologies: string[];
    repoUrl?: string;
}

export const webProjects: Project[] = [
    {
        slug: 'cerise-v2',
        title: 'CERISE V2 — Travail de fin d’études',
        context: 'Stage de 14 semaines à l’ARSIA · 2025',
        description: "Refonte des interfaces de commande de matériel du portail CERISE, utilisé par les éleveurs wallons pour le recensement de leurs animaux. "
            + "J'ai analysé la version existante (cas d'utilisation, diagrammes de flux, bases de données), puis développé les nouvelles interfaces en React "
            + "et les routes de l'API en Python, avec des tests automatisés.",
        details: [
            "CERISE est le portail de l'ARSIA utilisé par les éleveurs wallons pour le recensement de leurs animaux. Pendant mon stage de fin d'études de 14 semaines, j'ai travaillé sur la refonte de ses interfaces de commande de matériel d'identification.",
            "J'ai commencé par analyser la version existante : cas d'utilisation, diagrammes de flux et bases de données. Les schémas ci-dessous viennent de cette analyse : commande de matériel, recommande d'une boucle perdue, rubrique SaniCommande et gestion des colis.",
            "J'ai ensuite développé les nouvelles interfaces en React et TypeScript, ainsi que les routes de l'API en Python avec SQLAlchemy et Marshmallow.",
            "Le tout est couvert par des tests automatisés, écrits avec Pytest et Robot Framework.",
        ],
        technologies: ['React', 'TypeScript', 'Python', 'SQLAlchemy', 'Marshmallow', 'Robot Framework', 'Pytest'],
    },
    {
        slug: 'infradapt-api',
        title: 'Infradapt — API',
        context: 'Projet en équipe de 3 · 2023-2024',
        description: "API REST d'une application qui recense les lieux et leurs aménagements pour les personnes en situation de handicap. "
            + "J'y ai principalement travaillé : connexion par jeton JWT, mots de passe chiffrés, envoi d'images, recherches favorites et documentation Swagger.",
        technologies: ['Node.js', 'Express', 'Sequelize', 'PostgreSQL', 'JWT'],
    },
    {
        slug: 'infradapt-app',
        title: 'Infradapt — Application mobile et back-office',
        context: 'Projet en équipe de 3 · 2023-2024',
        description: "Application mobile pour chercher un lieu adapté sur une carte et enregistrer ses recherches, "
            + "accompagnée d'un site d'administration pour gérer les lieux, les aménagements, les types de handicap et les utilisateurs.",
        technologies: ['React Native', 'Expo', 'React', 'Redux', 'Ant Design'],
    },
    {
        slug: 'unite-scoute',
        title: 'Gestion d’unité scoute',
        context: "Projet d'école à 2 (IESN) · 2022-2023",
        description: "Application de bureau pour gérer les membres d'une unité scoute : inscriptions, dossiers, fiches médicales et recherches, "
            + "sur une base de données de 25 tables, avec une architecture en couches (interface, métier, accès aux données).",
        details: [
            "Application de bureau réalisée en binôme pour gérer les membres d'une unité scoute : inscriptions, dossiers, fiches médicales et recherches.",
            "Nous avons d'abord conçu la base de données : un schéma entité-association, puis sa traduction en schéma relationnel, pour arriver à 25 tables dans MySQL.",
            "L'application est écrite en Java avec une interface Swing. Elle suit une architecture en couches qui sépare l'interface, les règles métier et l'accès aux données (JDBC).",
        ],
        technologies: ['Java', 'Swing', 'MySQL', 'JDBC'],
    },
    {
        slug: 'portfolio',
        title: 'Ce portfolio',
        context: 'Projet personnel · 2026',
        description: "Le site que vous consultez : un style par saison, des scènes en pixel art, une navigation adaptée au mobile "
            + "et un contenu séparé du code pour être mis à jour facilement.",
        technologies: ['React', 'TypeScript', 'Vite', 'Vitest'],
        repoUrl: 'https://github.com/Galgo-dev/belle-guillaume-portfolio',
    },
];
