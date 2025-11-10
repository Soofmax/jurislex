# Jurislex – Landing Page (Vite + React + TypeScript + Tailwind)

Une vitrine professionnelle minimaliste construite avec Vite, React, TypeScript et TailwindCSS.

## Démarrage

- Installer les dépendances: `npm install`
- Développement: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`
- Linter: `npm run lint`
- Type-check: `npm run typecheck`

## Sécurité et Hébergement

Ce projet est un frontend statique. Les en‑têtes de sécurité (CSP, HSTS, X-Frame-Options, etc.) doivent être configurés côté hébergeur:

- Netlify: fichier `_headers` dans le dossier de publication
- Vercel: `vercel.json` avec configuration `headers`

Voir SECURITY.md pour les politiques recommandées.

## Documentation

- SECURITY.md – Politique de sécurité et gestion des secrets
- CONTRIBUTING.md – Guide de contribution
- CODE_OF_CONDUCT.md – Code de conduite
- ARCHITECTURE.md – Vue d’ensemble technique

## Roadmap

- Ajouter les en‑têtes sécurité (CSP/HSTS/…)
- Ajouter tests et couverture (Vitest/RTL)
- Optimiser images (WebP/AVIF + `<picture>`)
- Option: Prettier + Husky pour format/lint pre-commit
