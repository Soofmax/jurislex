# Contribuer

Merci de votre intérêt pour Jurislex. Voici les bonnes pratiques pour contribuer.

## Prérequis

- Node.js LTS
- npm

## Installation et développement

- `npm install`
- `npm run dev` pour lancer Vite en mode développement
- `npm run build` pour produire le build
- `npm run preview` pour prévisualiser le build
- `npm run lint` pour vérifier le code
- `npm run typecheck` pour vérifier les types

## Branches et Pull Requests

- Créez une branche de fonctionnalité : `feature/ma-fonctionnalite` ou `fix/mon-correctif`
- Commits concis : utilisez des messages clairs (ex. `feat: section hero responsive`)
- Ouvrez une PR, décrivez le changement, capturez les impacts (sécurité, perf, DX)

## Qualité et style

- TypeScript strict activé : corrigez les erreurs de type
- ESLint est requis avant PR (`npm run lint`)
- TailwindCSS pour le styling : gardez les classes utilitaires claires

## Sécurité

- Ne commitez jamais de secrets (cf. SECURITY.md)
- Respectez la CSP : pas d’inline scripts/styles non nécessaires
- Évitez les scripts tiers non indispensables

## Tests

- Si vous ajoutez des tests, visez Vitest + React Testing Library
- Ciblez en priorité les règles métier (si introduites) et les composants critiques