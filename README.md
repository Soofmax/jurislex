# Jurislex – Landing Page Tech Law

Vitrine professionnelle pour cabinet juridique orienté technologie, construite avec Vite + React + TypeScript + TailwindCSS.

## Stack

- Vite 5, React 18, TypeScript
- TailwindCSS
- Icônes : lucide-react

## Démarrage

- `npm install`
- `npm run dev` : serveur de développement
- `npm run build` : build de production
- `npm run preview` : prévisualiser le build
- `npm run lint` : linting
- `npm run typecheck` : vérification des types

## Sécurité

Des en-têtes de sécurité stricts sont fournis :
- Netlify : `public/_headers`
- Vercel : `vercel.json`

Détails et politiques : voir `SECURITY.md`.

## Déploiement

- Netlify : assurez-vous que `public/_headers` est copié dans le dossier publié (`dist/`).
- Vercel : `vercel.json` est lu automatiquement et applique les headers.

## Contribuer

Voir `CONTRIBUTING.md` et `CODE_OF_CONDUCT.md`.

## Architecture

Description : `ARCHITECTURE.md`.
