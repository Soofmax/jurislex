# Jurislex – Landing Page (Vite + React + TypeScript + Tailwind)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Security: Dependabot](https://img.shields.io/badge/Security-Dependabot-blue.svg)](https://github.com/[USER]/[REPO]/security/dependabot)
[![CI](https://github.com/[USER]/[REPO]/workflows/CI/badge.svg)](https://github.com/[USER]/[REPO]/actions)
[![Coverage](https://codecov.io/gh/[USER]/[REPO]/branch/main/graph/badge.svg)](https://codecov.io/gh/[USER]/[REPO])

Une vitrine professionnelle minimaliste construite avec Vite, React, TypeScript et TailwindCSS.

## Démarrage

- Installer les dépendances: `npm install`
- Développement: `npm run dev`
- Build: `npm run build`
- Preview: `npm run preview`
- Linter: `npm run lint`
- Type-check: `npm run typecheck`
- Tests: `npm run test`
- Coverage: `npm run test:coverage`

## 🔒 Security

Ce projet suit des bonnes pratiques de sécurité:

- ✅ Scans automatisés (Gitleaks, npm audit, Dependabot)
- ✅ En-têtes CSP/HSTS/XFO
- ✅ Aucun secret dans le bundle client (variables `VITE_*` publiques uniquement)
- ✅ Gestion d’erreurs en production (monitoring, sanitisation)
- ✅ Mises à jour de dépendances régulières

Voir [SECURITY.md](SECURITY.md) pour plus de détails.

## Sécurité et Hébergement

Ce projet est un frontend statique. Les en‑têtes de sécurité (CSP, HSTS, X-Frame-Options, etc.) doivent être configurés côté hébergeur:

- Netlify: fichier `_headers` dans le dossier de publication
- Vercel: `vercel.json` avec configuration `headers`

## Documentation

- SECURITY.md – Politique de sécurité et gestion des secrets
- CONTRIBUTING.md – Guide de contribution
- CODE_OF_CONDUCT.md – Code de conduite
- ARCHITECTURE.md – Vue d’ensemble technique
- CHANGELOG.md – Historique des changements
- LICENSE – MIT

## 📸 Screenshots

Placeholders à remplacer:
- docs/screenshots/homepage.png
- docs/screenshots/trip-detail.png
- docs/screenshots/dark-mode.png

## Roadmap

- Ajouter les en‑têtes sécurité (CSP/HSTS/…)
- Ajouter tests et couverture (Vitest/RTL)
- Optimiser images (WebP/AVIF + `<picture>`)
- Prettier + Husky pour format/lint pre-commit
