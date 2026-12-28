# Frontend

This directory contains the responsive Angular and TypeScript web application.
It uses standalone components, strict TypeScript, SCSS, feature-based routing,
and Ionic Angular's standalone UI APIs. Capacitor and native projects are
deferred until mobile packaging is needed.

Ionic Angular 9.1.2 publishes its standalone API entry point at
`@ionic/angular` (the package root); it does not export
`@ionic/angular/standalone`.

## Requirements

- Node.js 24.15.0 or newer (Angular 22 requirement)
- npm 11 or newer

## Local development

From this directory, install dependencies and start the development server:

```powershell
npm install
npm start
```

The app is served at `http://localhost:4200`.

Available checks:

```powershell
npm run lint
npm run format:check
npm test
npm run build
```

Use `npm run format` to format project files. Set a local API base URL in
`src/environments/environment.ts`; production builds use
`src/environments/environment.production.ts`. Do not put secrets in frontend
environment files because browser bundles are public.

### Windows PowerShell

If PowerShell blocks `npm.ps1` because script execution is disabled, use
`npm.cmd` in place of `npm`, for example `npm.cmd install` or
`npm.cmd run lint`. This does not require changing the PowerShell execution
policy.
