// Single source of truth for the portfolio content. Edit here.
// Translatable fields are [fr, en] tuples: resolve them with t(field) from useLang().
export const profile = {
    name: 'Adelphe Angelo',
    firstName: 'Adelphe',
    role: ['Ingénieur des travaux informatiques', 'IT Engineer'],
    headline: ['Développeur Full Stack & DevOps', 'Full Stack & DevOps Developer'],
    speciality: [
        "Spécialisé dans l'intégration d'API de paiement mobile et bancaire · Fintech",
        'Specialised in mobile and bank payment API integration · Fintech',
    ],
    tagline: [
        'Je construis des solutions de paiement sûres et fiables pour connecter les entreprises à leurs clients.',
        'I build safe, reliable payment solutions that connect businesses to their customers.',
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
        icon: 'CreditCard',
        title: ['Paiement mobile & bancaire', 'Mobile & bank payments'],
        text: [
            "Intégration d'API : initiation du paiement, webhooks, suivi et réconciliation des transactions.",
            'API integration: payment initiation, webhooks, transaction tracking and reconciliation.',
        ],
        tags: [
            ['Mobile money', 'Webhooks', 'Transactions'],
            ['Mobile money', 'Webhooks', 'Transactions'],
        ],
    },
    {
        icon: 'Layers',
        title: ['Applications web & mobile', 'Web & mobile applications'],
        text: [
            'Conception de bout en bout : du modèle de données à l’interface, sur web et mobile.',
            'End-to-end design: from the data model to the interface, on web and mobile.',
        ],
        tags: [
            ['React', 'Flutter', 'API'],
            ['React', 'Flutter', 'API'],
        ],
    },
    {
        icon: 'Container',
        title: ['DevOps', 'DevOps'],
        text: [
            'Conteneurisation, pipelines CI/CD et déploiement sur serveurs Linux.',
            'Containerisation, CI/CD pipelines and deployment on Linux servers.',
        ],
        tags: [
            ['Docker', 'CI/CD', 'Linux'],
            ['Docker', 'CI/CD', 'Linux'],
        ],
    },
    {
        icon: 'ShieldCheck',
        title: ['Sécurité des flux financiers', 'Financial flow security'],
        text: [
            'Une sensibilité sécurité appliquée à chaque flux qui touche à l’argent.',
            'A security mindset applied to every flow that touches money.',
        ],
        tags: [
            ['Sécurité', 'Fintech'],
            ['Security', 'Fintech'],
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
    ['Fintech & inclusion financière', 'Fintech & financial inclusion'],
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
        title: ['HR-Pay', 'HR-Pay'],
        kind: ['Fintech', 'Fintech'],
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
        kind: ['Fintech', 'Fintech'],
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
        kind: ['Web', 'Web'],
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
        kind: ['Desktop', 'Desktop'],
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
        kind: ['Web', 'Web'],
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
];

export const education = [
    {
        period: ['2026 — en cours', '2026 — present'],
        title: ['Master 1 ICT, option SIGL', 'Master 1 ICT, SIGL option'],
        text: ['Systèmes informatiques et génie logiciel', 'Computer systems and software engineering'],
    },
    {
        period: ['2023 — 2026', '2023 — 2026'],
        title: ['Licence', "Bachelor's degree"],
        text: ['Génie logiciel, puis systèmes et réseaux informatique', 'Software engineering, then computer systems and networks'],
    },
    {
        period: ['2021 — 2023', '2021 — 2023'],
        title: ['Licence 1 et 2', "Bachelor's, years 1 and 2"],
        text: ['Physique', 'Physics'],
    },
    { period: ['2021', '2021'], title: ['Baccalauréat C', 'Baccalauréat C'], text: ['', ''] },
];

export const languages = [
    { name: ['Français', 'French'], level: ['courant', 'Fluent'] },
    { name: ['Anglais', 'English'], level: ['basique', 'Basic'] },
];
