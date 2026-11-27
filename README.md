
# Characterize

Lightweight, interactive character sheet platform
for Chronicles of Darkness and related systems.

## Technology

- TypeScript
- HTML5
- CSS
- Vite
- Vitest
- GitHub Actions
- GitHub Pages

## Development

Install dependencies:

    npm ci

Start development server:

    npm run dev

Check TypeScript:

    npm run typecheck

Run unit tests:

    npm run test:run

Build production application:

    npm run build

## Architecture

- src/domain — Character models and definitions
- src/rules — Game mechanics and calculations
- src/state — Application state and persistence
- src/ui — Interface components and interaction
- src/styles — Visual styling
- tests — Automated tests

## Deployment

Production builds are automatically deployed to
GitHub Pages through GitHub Actions.