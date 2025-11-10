# Security Policy

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| 1.x.x   | :white_check_mark: |

## Reporting a Vulnerability

DO NOT open public issues for security vulnerabilities.

Instead, please report security vulnerabilities to: [TON_EMAIL_SÉCURITÉ]

Include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

Response timeline:
- Initial response: 48 hours
- Status update: 7 days
- Fix timeline: 30 days for CRITICAL, 90 days for others

## Security Measures

This project implements:
- Automated dependency scanning (Dependabot)
- npm audit in CI/CD
- Secret scanning (Gitleaks)
- Security headers (CSP, HSTS, X-Frame-Options)
- No secrets in environment variables exposed to client

## Environment Variables

WARNING: Never put secrets in `VITE_*` variables as they are exposed in the client bundle.

Safe for VITE_:
- Public API URLs
- Feature flags
- Public analytics IDs

Never in VITE_:
- API keys/secrets
- Database credentials
- Private tokens
- Encryption keys

Use a backend/edge function for sensitive operations.

## Recommended Security Headers

Configure at your hosting provider (Netlify/Vercel/CDN):

- Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
- X-Frame-Options: DENY
- X-Content-Type-Options: nosniff
- Referrer-Policy: strict-origin-when-cross-origin
- Permissions-Policy: camera=(), geolocation=(), microphone=()
- Content-Security-Policy:
  ```
  default-src 'self';
  img-src 'self' https: data:;
  style-src 'self';
  font-src 'self' data:;
  script-src 'self' 'unsafe-inline' 'unsafe-eval';
  connect-src 'self' https://api.example.com;
  frame-ancestors 'none';
  base-uri 'self';
  form-action 'self';
  ```