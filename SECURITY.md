# Sécurité et Gestion des Secrets

Ce projet est une application front-end (Vite + React + TypeScript). Même sans backend dans ce dépôt, nous appliquons des bonnes pratiques de sécurité.

## En-têtes de Sécurité (CSP, HSTS, etc.)

Les en-têtes de sécurité doivent être fournis par la plateforme d’hébergement (Netlify/Vercel/CDN). À configurer au moment du déploiement :

- Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: no-referrer
- Permissions-Policy: camera=(), geolocation=(), microphone=(), interest-cohort=()
- Content-Security-Policy:
  ```
  default-src 'self';
  img-src 'self' https: data:;
  style-src 'self' https://fonts.googleapis.com;
  font-src 'self' https://fonts.gstatic.com;
  script-src 'self';
  connect-src 'self';
  frame-ancestors 'none';
  ```

Choisir Netlify (_headers) ou Vercel (vercel.json) et appliquer les en-têtes ci‑dessus.

## Gestion des Secrets

- Ne commitez jamais de secrets (.env, clés API sensibles, jetons) dans le dépôt.
- N’utilisez jamais de clés “service role” ou à privilèges côté client (visible dans le bundle).
- Si une intégration externe est nécessaire (ex: analytics), utilisez des clés publiques seulement.
- Les variables d’environnement doivent être gérées par la plateforme (Netlify/Vercel) et exposées uniquement si elles sont non sensibles.

## Intégrité des Assets Externes

- Pas de styles inline dans index.html.
- Fonts Google: autoriser via CSP (style-src et font-src). En alternative, auto‑héberger les fontes pour supprimer les dépendances externes.

## Journalisation et Erreurs

- Éviter les logs verbeux en production.
- Ne pas exposer d’informations sensibles dans les erreurs.

## Conformité (RGPD, Licences)

- Si des cookies/analytics sont ajoutés, prévoir une bannière de consentement.
- Conserver l’attribution de licences (MIT, crédits éventuels).

## Surveillance des Vulnérabilités

- Mettre en place un scan régulier des dépendances (npm audit/Snyk/OSS Index).
- Ajouter un job CI de scanning de secrets (gitleaks/trufflehog) sur pushes/PR.

## Signalement des Vulnérabilités

Si vous découvrez une faille potentielle :
- Ne l’exploitez pas.
- Décrivez-la de façon responsable (étapes de reproduction, impact).
- Contact: ouvrir une issue “Security” privée ou contacter l’équipe responsable du déploiement.