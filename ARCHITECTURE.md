# Architecture

Jurislex est une SPA (Single Page Application) construite avec Vite + React + TypeScript + TailwindCSS.

## Vue d’ensemble

- Entrée : `index.html` (monte `#root` et charge le bundle)
- Bootstrap : `src/main.tsx` (React StrictMode)
- UI : `src/App.tsx` (sections Hero, Expertise, About, CTA, Footer)
- Style : `src/index.css` + Tailwind config (`tailwind.config.js`)
- Build : Vite (`vite.config.ts`)

```
index.html
  └─ src/main.tsx
       └─ <App />
            ├─ Hero
            ├─ Expertise
            ├─ About
            ├─ CTA
            └─ Footer
```

## Sécurité (prod)

- Netlify : `public/_headers` (en-têtes stricts)
- Vercel : `vercel.json` (en-têtes stricts)
- CSP sans `unsafe-inline` (styles/scripts), autorisations limitées à Google Fonts

## Déploiement

- Build : `npm run build` → `dist/`
- Publication : Netlify/Vercel recommandés
- Les headers sont appliqués automatiquement selon la plateforme

## Évolutions possibles

- Découper `App.tsx` en sous-composants
- Ajout tests (Vitest + RTL) avec couverture et gate CI
- Bannière de consentement si analytics
- Optimisations images (WebP/AVIF + `<picture>`)