// Single source of truth for the portfolio content. Edit here.
// Translatable fields are [fr, en] tuples: resolve them with t(field) from useLang().
export const profile = {
    name: 'Adelphe Angelo',
    firstName: 'Adelphe',
    role: ['Ingénieur des travaux informatiques', 'IT Engineer'],
    headline: ['Développeur Full Stack & DevOps', 'Full Stack & DevOps Developer'],
    speciality: [
        "ERP sur mesure, e-commerce, applications web et mobile, intégrations d'API : de l'idée au déploiement.",
        'Custom ERP, e-commerce, web and mobile applications, API integrations: from idea to deployment.',
    ],
    tagline: [
        'Je conçois et déploie des logiciels sur mesure, sûrs et fiables, qui font tourner votre activité.',
        'I design and ship custom software, safe and reliable, that keeps your business running.',
    ],
    location: ['Yaoundé, Cameroun', 'Yaoundé, Cameroon'],
    experienceYears: 4,
    experienceLabel: ['4 ans', '4 years'],
    degree: ['Master 1 ICT, option SIGL', 'Master 1 ICT, SIGL option'],
    email: 'adelphedoua04@gmail.com',
    linkedin: 'https://www.linkedin.com/in/adelphe-doua-6480973a8',
    github: 'https://github.com/adelpheangelo04',
    githubUser: 'adelpheangelo04',
};

export const services = [
    {
        title: ['ERP & logiciels sur mesure', 'Custom ERP & business software'],
        text: [
            'Gestion des stocks, des clients, des accès et du reporting : un outil taillé pour votre façon de travailler, web ou desktop.',
            'Inventory, customers, access control and reporting: a tool shaped around the way you work, on web or desktop.',
        ],
        tags: [
            ['Gestion', 'Rôles & accès', 'Reporting', 'Desktop'],
            ['Management', 'Roles & access', 'Reporting', 'Desktop'],
        ],
    },
    {
        title: ['E-commerce & réservation en ligne', 'E-commerce & online booking'],
        text: [
            'Boutiques, catalogues, commandes, réservations et notifications automatiques : de quoi vendre et prendre des rendez-vous sans intermédiaire.',
            'Shops, catalogues, orders, bookings and automatic notifications: everything to sell and take appointments directly.',
        ],
        tags: [
            ['Boutique', 'Catalogue', 'Réservation', 'E-mails'],
            ['Shop', 'Catalogue', 'Booking', 'Emails'],
        ],
    },
    {
        title: ['Applications web & mobile', 'Web & mobile applications'],
        text: [
            'Conception de bout en bout : du modèle de données à l’interface, sur web et mobile.',
            'End-to-end design: from the data model to the interface, on web and mobile.',
        ],
        tags: [
            ['React', 'Flutter', 'API', 'Responsive'],
            ['React', 'Flutter', 'API', 'Responsive'],
        ],
    },
    {
        title: ['API, intégrations & paiements', 'APIs, integrations & payments'],
        text: [
            'Connecter vos outils entre eux et à des services tiers : paiement mobile et bancaire, notifications, synchronisation de données.',
            'Connect your tools to each other and to third-party services: mobile and bank payments, notifications, data synchronisation.',
        ],
        tags: [
            ['REST', 'Webhooks', 'Paiement', 'Synchronisation'],
            ['REST', 'Webhooks', 'Payments', 'Synchronisation'],
        ],
    },
    {
        title: ['Automatisation & données', 'Automation & data'],
        text: [
            'Scripts, tableaux de bord et indicateurs automatiques à la place des tâches manuelles : du temps gagné, moins d’erreurs.',
            'Scripts, dashboards and automatic indicators in place of manual tasks: time saved, fewer errors.',
        ],
        tags: [
            ['Python', 'Scripts', 'Indicateurs', 'Rapports'],
            ['Python', 'Scripts', 'Indicators', 'Reports'],
        ],
    },
    {
        title: ['DevOps & sécurité', 'DevOps & security'],
        text: [
            'Conteneurisation, pipelines CI/CD, déploiement sur serveurs Linux, et une exigence de sécurité appliquée à chaque projet.',
            'Containerisation, CI/CD pipelines, deployment on Linux servers, and a security mindset applied to every project.',
        ],
        tags: [
            ['Docker', 'CI/CD', 'Linux', 'OWASP'],
            ['Docker', 'CI/CD', 'Linux', 'OWASP'],
        ],
    },
];

// The full menu, offered as a picker above the contact form. Groups are [fr, en].
export const offers = [
    {
        group: ['Logiciels de gestion', 'Business software'],
        items: [
            ['ERP sur mesure', 'Custom ERP'],
            ['Gestion de stock & inventaire', 'Stock & inventory management'],
            ['CRM & suivi clients', 'CRM & customer tracking'],
            ['Gestion des accès & rôles', 'Access & role management'],
            ['Application desktop', 'Desktop application'],
        ],
    },
    {
        group: ['Vente & présence en ligne', 'Selling & online presence'],
        items: [
            ['Boutique e-commerce', 'E-commerce shop'],
            ['Réservation en ligne', 'Online booking'],
            ['Site vitrine / portfolio', 'Showcase site / portfolio'],
            ['Application web (SaaS)', 'Web application (SaaS)'],
            ['Application mobile', 'Mobile application'],
        ],
    },
    {
        group: ['Intégrations & données', 'Integrations & data'],
        items: [
            ["Intégration d'API", 'API integration'],
            ['Paiement mobile & bancaire', 'Mobile & bank payments'],
            ['Automatisation & scripts', 'Automation & scripts'],
            ['Tableaux de bord & reporting', 'Dashboards & reporting'],
            ['Migration de données', 'Data migration'],
        ],
    },
    {
        group: ['Infrastructure & suivi', 'Infrastructure & support'],
        items: [
            ['Déploiement & DevOps', 'Deployment & DevOps'],
            ['Audit & sécurisation', 'Security audit & hardening'],
            ['Maintenance & évolution', 'Maintenance & evolution'],
            ['Formation & mentorat', 'Training & mentoring'],
        ],
    },
];

export const stack = [
    { group: ['Langages', 'Languages'], items: ['Python', 'TypeScript', 'PHP', 'Java'] },
    { group: ['Frontend & mobile', 'Frontend & mobile'], items: ['React', 'Tailwind CSS', 'Vue.js', 'Angular', 'React Native', 'Flutter'] },
    { group: ['Backend', 'Backend'], items: ['FastAPI', 'Flask', 'Next.js', 'Laravel', 'Spring Boot'] },
    { group: ['Sécurité & qualité', 'Security & quality'], items: ['OWASP', 'JWT', 'OAuth2', 'TLS', 'PCI-DSS'] },
    { group: ['Données', 'Data'], items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Supabase'] },
    { group: ['DevOps', 'DevOps'], items: ['Docker', 'Git', 'GitLab', 'CI/CD', 'Linux', 'cPanel'] },
];

export const interests = [
    ['Cybersécurité', 'Cybersecurity'],
    ['Intelligence artificielle', 'Artificial intelligence'],
    ['Logiciels de gestion', 'Business software'],
    ['E-commerce', 'E-commerce'],
    ['Mobile money', 'Mobile money'],
    ['Architecture microservices', 'Microservices architecture'],
    ['Automatisation DevOps', 'DevOps automation'],
    ['Open source', 'Open source'],
    ['Sécurité réseau', 'Network security'],
    ['Football', 'Football'],
    ['Course à pied', 'Running'],
];

export const availability = [
    ['Missions freelance', 'Freelance assignments'],
    ['Collaborations et projets open source', 'Collaborations and open source projects'],
    ['Mentorat de développeurs juniors', 'Mentoring junior developers'],
    ['Opportunités en entreprise', 'Opportunities in companies'],
];

// Real work, described without client names.
export const projects = [
    {
        title: ["Automatisation d'un parc industriel", 'Industrial fleet automation'],
        kind: ['Industrie', 'Industry'],
        metric: ['milliers de machines', 'thousands of machines'],
        text: [
            "Script analysant l'état de milliers de machines industrielles à la place d'un processus manuel, avec calcul automatique des indicateurs de performance et de maintenance : du temps gagné, moins d'erreurs.",
            'Script analysing the status of thousands of industrial machines in place of a manual process, with automatic calculation of performance and maintenance indicators: time saved, fewer errors.',
        ],
        tags: [
            ['Python', 'Automatisation', 'Indicateurs'],
            ['Python', 'Automation', 'Indicators'],
        ],
    },
    {
        title: ["Gestion de mutuelle d'entreprise", 'Company mutual society management'],
        kind: ['ERP · Web', 'ERP · Web'],
        metric: ['', ''],
        text: [
            'Application web de gestion et de suivi : interface, architecture backend, suivi et gestion des accès utilisateurs.',
            'Web management and tracking application: interface, backend architecture, user access tracking and management.',
        ],
        tags: [
            ['Web', 'Backend', 'Accès utilisateurs'],
            ['Web', 'Backend', 'User access'],
        ],
    },
    {
        title: ['Gestion de biens immobiliers', 'Real estate management'],
        kind: ['ERP · Desktop', 'ERP · Desktop'],
        metric: ['', ''],
        text: [
            'Application desktop : interface et architecture backend, avec inventaire, suivi et reporting.',
            'Desktop application: interface and backend architecture, with inventory, tracking and reporting.',
        ],
        tags: [
            ['Desktop', 'Inventaire', 'Reporting'],
            ['Desktop', 'Inventory', 'Reporting'],
        ],
    },
    {
        title: ['Réservation pour salon de coiffure', 'Hair salon booking'],
        kind: ['E-commerce · Web', 'E-commerce · Web'],
        metric: ['', ''],
        text: [
            'Site responsive en Flask et CSS : catalogue des coiffures, réservation en ligne et notifications par e-mail de confirmation de rendez-vous.',
            'Responsive Flask and CSS site: hairstyle catalogue, online booking and email notifications confirming appointments.',
        ],
        tags: [
            ['Flask', 'CSS', 'E-mail'],
            ['Flask', 'CSS', 'Email'],
        ],
    },
    {
        title: ['HR-Pay', 'HR-Pay'],
        kind: ['Paiement', 'Payments'],
        metric: ['24 pays', '24 countries'],
        text: [
            "Passerelle de paiement couvrant 24 pays d'Afrique : intégration des paiements mobile et bancaires de plusieurs fournisseurs d'API. Full-stack, sécurité, monitoring et maintenance en production.",
            'Payment gateway covering 24 African countries: integration of mobile and bank payments from several API providers. Full-stack, security, monitoring and production maintenance.',
        ],
        tags: [
            ['Mobile money', 'Banques', 'Multi-fournisseurs', 'Production'],
            ['Mobile money', 'Banks', 'Multi-provider', 'Production'],
        ],
    },
    {
        title: ['Application de paiement mobile', 'Mobile payment application'],
        kind: ['Mobile', 'Mobile'],
        metric: ['PCI-DSS', 'PCI-DSS'],
        text: [
            "Développement full-stack et maintenance, au Cameroun et en Afrique. Cartes Visa et mobile money, chiffrement, authentification et contrôle d'accès, dans le respect des standards PCI-DSS. Architecture pensée pour la croissance multi-pays.",
            'Full-stack development and maintenance, in Cameroon and across Africa. Visa cards and mobile money, encryption, authentication and access control, in line with PCI-DSS standards. Architecture designed for multi-country growth.',
        ],
        tags: [
            ['Visa', 'Mobile money', 'Chiffrement', 'Scalabilité'],
            ['Visa', 'Mobile money', 'Encryption', 'Scalability'],
        ],
    },
];

// Qualifications and know-how, listed by kind (no dates).
export const acquis = [
    {
        kind: ['Diplôme', 'Degree'],
        title: ['Master 1 ICT, option SIGL', 'Master 1 ICT, SIGL option'],
        text: ['Systèmes informatiques et génie logiciel (en cours)', 'Computer systems and software engineering (in progress)'],
    },
    {
        kind: ['Licence', "Bachelor's"],
        title: ['Génie logiciel', 'Software engineering'],
        text: ['Systèmes et réseaux informatiques', 'Computer systems and networks'],
    },
    {
        kind: ['Terrain', 'Hands-on'],
        title: ['4 ans en production', '4 years in production'],
        text: ['Applications web, mobile et desktop, API, DevOps', 'Web, mobile and desktop applications, APIs, DevOps'],
    },
    {
        kind: ['Pratiques', 'Practices'],
        title: ['Sécurité & qualité', 'Security & quality'],
        text: ['OWASP, JWT, OAuth2, TLS, PCI-DSS', 'OWASP, JWT, OAuth2, TLS, PCI-DSS'],
    },
];

export const languages = [
    { name: ['Français', 'French'], level: ['courant', 'Fluent'] },
    { name: ['Anglais', 'English'], level: ['basique', 'Basic'] },
];
