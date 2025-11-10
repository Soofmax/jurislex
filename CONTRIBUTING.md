# Contribuer

Merci de votre intérêt pour ce projet. Voici les lignes directrices pour contribuer efficacement.

## Prérequis

- Node.js LTS
- npm
- Git

## Installation

- Cloner le repo
- Installer les dépendances: `npm install`
- Démarrer le serveur de dev: `npm run dev`
- Lancer la vérification TypeScript: `npm run typecheck`
- Linter: `npm run lint`

## Bonnes pratiques

- Respecter TypeScript strict et les conventions de code existantes.
- Écrire des composants simples et testables.
- Éviter l’introduction de dépendances non utilisées.

## Flux de travail

1. Créez une branche à partir de `main`.
2. Développez vos changements localement.
3. Vérifiez `typecheck` et `lint`.
4. Ouvrez une Pull Request avec:
   - Description claire
   - Captures d’écran si UI
   - Liste des impacts (sécurité, perf, DX)

## Tests

- Si vous ajoutez de la logique, fournissez des tests (Vitest/RTL si présent).
- Objectif: couverture mesurée et seuil minimal en CI (quand configuré).

## Sécurité

- Ne commitez aucun secret.
- Respectez la CSP/headers côté hébergeur (voir SECURITY.md).

## Revue

- La revue se concentre sur: lisibilité, sécurité, performance, cohérence, maintenabilité.
- Corrections demandées: répondez point par point.

Merci de contribuer !