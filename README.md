# Adelphe Angelo — Portfolio

Site d'une page : React + Vite + Tailwind + Framer Motion. Statique, prêt pour **Vercel**.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## Modifier le contenu

Tout le texte est dans `src/data/profile.js` (infos, services, catalogue d'offres, acquis, stack, centres d'intérêt, disponibilités).

## Design

Direction éditoriale : papier chaud, typographie serif (Instrument Serif), accent vermillon, sans dégradé. Thème clair par défaut, sombre au choix.

Interactions liées au scroll : nom géant en parallaxe, bandeau dont la vitesse suit le scroll, reçu qui s'imprime pendant la lecture du profil, expertise en défilement horizontal, rangées de stack qui dérivent, rail de sections.

Section **Services** : catalogue complet des offres (ERP, e-commerce, web, mobile, API, automatisation, DevOps…) à cocher ; la sélection pré-remplit le formulaire de contact.

Autres : simulateur d'intégration d'API de paiement (succès, refus, timeout, webhook en double / idempotence, sans vraie transaction), terminal interactif (`help`, `whoami`, `stack`, `coffee`, `sudo hire-me`…), palette `Ctrl/⌘ + K`, dépôts GitHub chargés en direct (utilisateur `adelpheangelo04`).

## Langues

Le site est bilingue français / anglais. La langue par défaut est le choix mémorisé (`localStorage`, clé `lang`), sinon l'anglais si le navigateur est en anglais, sinon le français. Le bouton **EN / FR** de l'en-tête, la palette `Ctrl/⌘ + K` ou la commande `lang en|fr` du terminal changent la langue. Dans `src/data/profile.js`, chaque champ traduisible est un tuple `[français, anglais]`, lu avec `t(champ)` (voir `src/lib/i18n.jsx`).

## Contact

Le formulaire fonctionne sans serveur : par défaut il ouvre la messagerie du visiteur avec un message pré-rempli. Pour un envoi direct, créer un formulaire Formspree (ou équivalent) et définir `VITE_CONTACT_ENDPOINT` (voir `.env.example`) dans Vercel.

## Accessibilité

Lien d'évitement, focus clavier visible, `prefers-reduced-motion` respecté (pas d'animation, expertise sans défilement horizontal), contenu de repli sans JavaScript.

## Déploiement

Importer le dépôt sur Vercel (Vite détecté, sortie `dist`). Aucune variable d'environnement requise.
