# Synapse HEA: frontend and hosting guidance

## What this patch changes

- Replaces the generic landing-page card grid with a coherent visual system and a clearly labelled **illustrative** app preview (no real patient information).
- Gives the authenticated application a more intentional role-based sidebar/navigation shell.
- Gives the dashboard role-specific actions, real API-provided metrics, and **honest error/loading states** (never fabricated zeros).
- Standardizes buttons, form fields, cards, badges, spacing, accessibility, and mobile responsiveness. Keeps existing API routes intact.
- Removes prefilled demo credentials from the sign-in form. A public demo must **never** expose real credentials or real patient information.
- Adds an **optional UI-only** GitHub Pages workflow. This does **not** host the backend.

## Publishing the frontend preview

After merging the changes into `main`:

1. Go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. The workflow `.github/workflows/pages-preview.yml` builds `frontend` with `--base=/synapse-hea-healthcare-system/` and uses hash routing on GitHub Pages (to avoid direct-route 404s).
3. The resulting URL should be `https://nomaanmunshi.github.io/synapse-hea-healthcare-system/` when Pages is enabled and the deployment succeeds. Do not assume the URL works before GitHub reports a successful deployment.
4. It is explicitly a **static frontend preview**. Login and registration are disabled there until a secure full-stack hosting strategy exists.

## Full application hosting is a separate deployment

The live Spring Boot API requires a Java runtime plus MySQL, Redis, persistence for uploaded files and backups, environment secrets, HTTPS, monitoring, and a properly scoped demo data policy. GitHub Pages cannot run any of these.

**Critical current auth limitation:** `backend/.../auth/AuthController.java` sets the refresh cookie to `SameSite=Strict` and scopes it to `/api/v1/auth`. A GitHub Pages frontend on `github.io` talking to an unrelated backend domain would not send that cookie for refresh, even when CORS is configured. Do **not** solve this by blindly weakening cookie settings. For an interactive demo, prefer serving frontend and backend behind one HTTPS domain/reverse proxy; then test login, refresh, logout and CSRF protections end to end.

A practical deployment sequence: choose a backend host and database/Redis options; create **demo-only** accounts and synthetic records; secure configuration and secret storage; host the API; configure reverse proxy and origin/cookies; run API and UI smoke tests; finally publish an interactive demo.

## Next design and feature work

This is a design-foundation patch, not a production-readiness claim. Follow-on work should prioritize:

1. Standardized status/validation/error treatment across all booking and clinical forms; confirmation dialogs for destructive actions.
2. An appointment calendar and guided booking steps, accessible tabular views for admins, and more polished prescription/document workflows.
3. Usability testing with patient/doctor/admin flows; visual regression tests and automated accessibility checks.
4. Only after core workflows are stable: an optional **non-diagnostic** support assistant for navigation, FAQs, and help locating UI features. Keep all model API keys on the server, prohibit real patient data in prompts, and avoid clinical recommendations.

The goal is better usability and responsible engineering decisions, not a longer list of technologies.
