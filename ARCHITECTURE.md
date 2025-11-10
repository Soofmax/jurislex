# Architecture

## Vue d’ensemble

- Front-end SPA: Vite + React + TypeScript + TailwindCSS
- Structure minimale:
  - `index.html`: point d’entrée
  - `src/main.tsx`: bootstrap React
  - `src/App.tsx`: layout et sections
  - `src/index.css`: Tailwind

## Principes

- Composants fonctionnels, styles utilitaires (Tailwind).
- Icônes: `lucide-react`.
- Aucune logique backend dans ce dépôt.

## Sécurité/Prod

- En-têtes de sécurité gérés par l’hébergeur (Netlify/Vercel).
- CSP stricte (voir SECURITY.md).
- Pas de secrets côté client.

## Évolutions recommandées

- Ajout de tests (Vitest + RTL) et couverture en CI.
- Abstraction client API si backend ajouté.
- Découpage de composants si la complexité augmente.
- Optimisation images (WebP/AVIF, `<picture>`).

## Déploiement

- Netlify: ajouter `_headers` avec les en‑têtes.
- Vercel: ajouter `vercel.json` avec headers.
- CDN: forcer HTTPS, HSTS, et CSP.