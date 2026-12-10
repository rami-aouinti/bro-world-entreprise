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

## Corporate experience
The shared navigation provides a solution mega menu and the catalog at `/solutions/`. Six statically generated detail pages use a single typed catalog. Status labels distinguish public projects from solution areas. TypeScript skips external declaration-file checking to avoid the Next.js URLPattern dependency declaration mismatch; application source remains strict.

## Material UI corporate identity
The React application now uses Material UI 7, Emotion SSR cache integration, shared light/dark theme tokens, Material icons and CTA buttons. The original Vuetify PRO reference is not included in production styles. Product marks are generic icon-based identities, not final logos. Technology and About are dedicated static pages; the architecture diagram describes a reference approach, not verified deployment topology.

## International platform
English root routes and static German/French routes under `/de/` and `/fr/`. Localized overview and product copy, shared language navigation, canonical/hreflang on localized pages, multilingual sitemap and robots.txt. Localized technology/about/resources pages are intentionally shorter than English counterparts. HTML root language is updated client-side; localized content wrapper has server-rendered lang. Legal pages and full translation parity remain pending.
