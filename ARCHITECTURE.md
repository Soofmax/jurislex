# Architecture Overview

## Tech Stack

- Framework: React 18.3
- Build Tool: Vite 5.4
- Language: TypeScript
- Styling: Tailwind CSS 3.4
- Routing: React Router (recommended)
- i18n: i18next (recommended)
- Testing: Vitest + React Testing Library
- Linting: ESLint 9.x + Prettier 3.x

## Project Structure (recommended)

```
src/
├── components/       # Reusable UI components
├── pages/            # Route-level components
├── hooks/            # Custom React hooks
├── utils/            # Helper functions & API client
├── data/             # Static data & i18n translations
├── assets/           # Images, fonts, static files
└── App.tsx           # Root component
```

## Data Flow

1. User interaction → Component
2. Component → Hook (business logic)
3. Hook → API client (utils/api.ts)
4. API response → State update
5. State → Component re-render

## Key Patterns

- Composition: small, focused components
- Custom Hooks: business logic separation
- Context API: dark mode, i18n
- Error Boundaries: graceful error handling
- Lazy Loading: code splitting on routes

## Performance Strategies

- Vite for fast HMR
- React.lazy() for route-based splitting
- Optimized Tailwind (PurgeCSS)
- Image lazy loading
- Debounced search

## Security Measures

- CSP headers
- No secrets in VITE_ variables
- Sanitized error messages in production
- Dependency scanning (Dependabot + npm audit)

## Testing Strategy

- Unit tests: utils, hooks, isolated components
- Integration tests: user flows, API interactions
- Coverage target: 80% statements, 70% branches

## Deployment

- Static build: `npm run build`
- Output: `dist/`
- Host: Netlify/Vercel/Cloudflare Pages
- Headers: See `public/_headers`