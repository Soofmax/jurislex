# Sécurité et conformité

Ce projet est une application front-end statique (Vite + React + TypeScript). Même sans backend intégré, nous appliquons des pratiques de sécurité rigoureuses pour une vitrine “production-grade”.

## En-têtes de sécurité (production)

Des en-têtes stricts sont configurés pour Netlify et Vercel :
- Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: no-referrer
- Permissions-Policy: camera=(), geolocation=(), microphone=(), interest-cohort=()
- Content-Security-Policy:  
  `default-src 'self'; img-src 'self' https: data:; style-src 'self' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; script-src 'self'; connect-src 'self'; frame-ancestors 'none';`

Implémentations :
- Netlify : fichier `public/_headers` (copié dans le répertoire de publication).
- Vercel : `vercel.json` avec `headers` globaux.

## Politique de secrets

- Ne jamais committer de secrets (.env, clés API, tokens). Utiliser les variables d’environnement fournies par la plateforme (Netlify/Vercel).
- Interdiction d’utiliser des clés sensibles côté client (ex. Supabase service role). Si un fournisseur côté client est requis, n’utiliser que des clés publiques restreintes aux opérations autorisées et aux origines de production.
- Les secrets doivent être tournés (rotation) et limités par IP/origine/permissions quand c’est possible.

## Scans et dépendances

- Scanner l’historique git et les commits avant publication : gitleaks ou trufflehog.
- Audit des dépendances hebdomadaire : `npm audit` (ou Snyk/OSS Index).
- Mettre à jour régulièrement (dependabot recommandé). Éviter les dépendances inutilisées.

## Journalisation et erreurs

- Limiter les logs verbeux en production. Ne pas afficher d’informations sensibles dans la console ou l’UI.
- Prévoir un handler global (error boundary) si l’application devient plus complexe.

## RGPD / Cookies

- Aucune collecte par défaut. Si des analytics ou pixels sont ajoutés, intégrer une bannière de consentement et documenter la finalité, la durée de conservation et les droits utilisateurs.

## Signalement de vulnérabilités

Merci de signaler de manière responsable toute vulnérabilité à : security@jurislex.example (remplacer par le contact officiel). Ne pas publier publiquement avant un correctif.