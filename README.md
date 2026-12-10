# Bro World Enterprise

Corporate website for https://bro-world.de. Next.js App Router, React, TypeScript and SCSS. Static export to `out/` for independent Apache/Plesk hosting.

## Development
Requires Node.js 22.
```sh
npm install
npm run dev
npm run typecheck
npm run build
```

Deploy the generated contents of `out/` to the domain's document root after backup and review. Do not copy the repository itself to the web root.

## Design
The supplied Vuetify Material Dashboard PRO SCSS is retained in design-reference, but not imported or distributed in the production build. The initial React theme is original, with material-inspired elevation, rounded shapes and responsive layout. Confirm the upstream license and public repository distribution rights before using or publishing proprietary assets.

## Scope
Initial English homepage, product overview, technology section, navigation and persistent theme. Product availability and legal business identity must be verified before launch. No backend, contact collection, analytics or production deployment yet. Next steps: localized routes, product details, legal pages, accessible design review, MUI integration and deployment pipeline. Generate and commit a lockfile after dependency validation.
