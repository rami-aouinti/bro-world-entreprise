# Bro World Enterprise

> Current status: Corporate Experience V2, with 48 indexed public routes and six legal draft routes in EN/DE/FR, a Symfony CMS, OIDC administration and manual release delivery. Historical implementation notes below describe earlier development stages and are not current operational instructions. See [final engineering audit](docs/CORPORATE-V2-AUDIT.md) and [legal readiness](docs/LEGAL-READINESS.md) before release. Public deployment of V2 is not approved.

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

## CMS foundation (development only)
Symfony 7.4 / PHP 8.4, Doctrine ORM and isolated MySQL 8.4. The frontend remains static and is not connected yet. Public read-only API exposes published solution content only: GET /api/v1/{locale}/solutions and GET /api/v1/{locale}/solutions/{slug}; health endpoints /health/live and /health/ready. No anonymous write endpoints.

For local testing set CMS_APP_SECRET, CMS_DB_PASSWORD, CMS_DB_ROOT_PASSWORD and CMS_DATABASE_URL (mysql://enterprise:URL_ENCODED_PASSWORD@database:3306/enterprise?serverVersion=8.4) in your shell or ignored .env file, then run:

```sh
docker compose -p bro-world-enterprise-cms -f compose.cms.yaml up -d --build
docker compose -p bro-world-enterprise-cms -f compose.cms.yaml exec cms php bin/console doctrine:migrations:migrate --no-interaction
curl -fsS http://127.0.0.1:8195/health/ready
```
The PHP built-in server is for local smoke testing only, not production. Before launch: lock dependencies, production PHP-FPM web server, authentication and authorization, admin CRUD, API Platform/OpenAPI, fixtures, frontend publishing integration, security tests and backup policy. No real credentials are committed.

## Development administration
`/admin/` is a static Material UI administration shell with a content list, draft/published counters and create/update form. It calls `/api/admin/solutions` on the same origin; a local reverse proxy is required to connect it to the CMS. The CMS requires a separately generated administrator token of at least 32 characters (`CMS_ADMIN_TOKEN`); empty tokens deny all requests. The browser keeps the token in memory only. Do not expose this temporary shared-token administration in production: individual authentication, roles, audit logging, rate limits and HTTPS deployment are pending. Published CMS records are visible in the public API, not yet in the static corporate pages. CI exercises rejection of unauthorized requests and draft/public transitions. No delete operation yet.

## Individual CMS credentials (development)
The shared CMS_ADMIN_TOKEN is superseded by database-backed per-user credentials. After migrations, an authorized server operator can run `php bin/console cms:admin:issue-token username editor` (roles: admin, editor, viewer). The command prints a random 256-bit bearer credential once; treat it as a secret. Only SHA-256 hashes are stored, expiry is 24 hours, and issuing again rotates the previous credential. Viewers can list but not mutate content. Successful edits and creates append actor/action/content ID audit records transactionally. This is not yet a full login system: Keycloak/OIDC, user management UI, revocation UI, login/rate limiting, audit viewer and production readiness remain pending. Do not expose the development CMS publicly.

## Content initialization and API contract
After migrating the CMS, run `php bin/console cms:content:seed` to insert 18 missing localized solution entries as drafts. Repeated execution preserves existing records and editorial changes. `--publish` publishes newly inserted entries only; review content before using it. The OpenAPI 3.0.3 JSON contract is served at `/api/docs/openapi.json`. This is a manually maintained contract, not API Platform or Swagger UI integration. The website still uses its static catalog; a publication bridge is required before CMS changes affect the corporate site. Composer explicitly constrains Symfony VarExporter to 7.4 for Doctrine LazyGhost compatibility.

## Static CMS publication bridge
The website uses the built-in catalog by default. To publish CMS text, export the published records using `php bin/console cms:content:export --no-ansi > snapshot.json` (run from backend), then from the repository root run `npm run cms:prepare -- backend/snapshot.json`, `npm run test:publishing`, `npm run build`. Review the generated site before deploying `out/`. The validator requires all 18 supported locale/slug combinations; incomplete exports, duplicate records and unknown slugs fail without replacing the generated content. New slugs and unpublishing a product require a route/catalog redesign; unpublishing currently blocks the next CMS build rather than removing an existing page. Only titles and descriptions are synchronized, including product SEO descriptions. No deployment, automated publication or rollback has been configured. Generated content must not contain confidential information; do not commit generated snapshots unless intentionally publishing them. Restore the tracked empty `app/generated/cms-content.json` for a baseline build. CMS CI now captures readiness diagnostics without exposing database credentials.

## Development media library
The administration Media library supports authenticated list, image upload and private previews, virtual nested folders, drag/drop, and initial alt text. Images (PNG/JPEG/WebP only) are verified and decoded/re-encoded with GD, capped at 5 MB input and 12 megapixels, stored under random identifiers outside the web root in a persistent Compose volume. The metadata database is separate. Viewer credentials may read but not upload. Back up the media volume together with MySQL. Current list is capped at 500 records; pagination, quotas, renaming/deletion, public asset publication, per-product logo assignment, OpenAPI extension and OIDC remain pending. No SVG or remote URL ingestion. The development server is not production-ready.

## Appearance Studio
Admin appearance settings include four color tokens, border radius, an allowlisted typography family and brand-name preview. Draft saves are editor/admin only; publishing is admin only. Optimistic revision checks prevent stale overwrites; writes are audited. Export published settings with `php bin/console cms:appearance:export --no-ansi > appearance-snapshot.json`, then `npm run cms:appearance -- backend/appearance-snapshot.json` and rebuild. MUI palette and selected CSS tokens consume the generated settings. Brand name currently affects preview only; logo assignments, hero imagery, complete CSS token coverage, contrast auditing and automatic deployment remain pending. No remote font URLs or arbitrary CSS accepted.

## Brand manager
Administrator-only explicit assignments select existing media for brand, favicon, six product logos and decorative hero imagery. Empty assignments retain the original design. The CLI `php bin/console cms:brand:export --no-ansi > brand-snapshot.json` exports only assigned files; `npm run cms:brand -- backend/brand-snapshot.json` validates checksums and image signatures and writes content-addressed public files plus a manifest. Use a clean build workspace to avoid retaining old public assets; removing an assignment does not erase previously deployed copies. Review the export before deployment. Brand name now appears in header/footer. No general page builder, hero text editor, asset deletion or automatic deployment yet. Brand assets are intentionally public after export.

## Corporate Page Builder
Five fixed page layouts in three locales (15 editable records). Edit title, description, optional internal CTA and SEO fields; save drafts or publish with admin permission. Revision checks and audit events protect updates. Export published overrides via `php bin/console cms:pages:export --no-ansi > pages-snapshot.json`, then `npm run cms:pages -- backend/pages-snapshot.json` before the static build. Existing pages retain built-in copy without overrides. CTA destinations are allowlisted internal routes. This is a structured content editor, not arbitrary HTML or drag-and-drop layout editing. Navigation, footer link configuration and custom sections remain future work.

## Navigation & Layout Studio
Localized header and footer labels, visibility and ordering of four internal routes, mega-menu product order/visibility, footer tagline and fixed GitHub link visibility. Draft/editor and publication/admin roles, revision checks and audit events. Export with `php bin/console cms:navigation:export --no-ansi > navigation-snapshot.json`, then `npm run cms:navigation -- backend/navigation-snapshot.json` before static build. Menus allow only known internal targets, not arbitrary URLs. The language switch and explore CTA remain fixed. Layout spacing, custom sections, drag/drop, additional social links and full viewport previews are not yet implemented.

## SEO & Analytics Center
Shared canonical and reciprocal hreflang metadata, Open Graph and Twitter cards for all 33 planned public routes; optional published brand/hero image; homepage WebSite JSON-LD. Run `npm run seo:check` after `npm run build` to inspect generated HTML and sitemap; CI uploads a JSON report. The admin center lists expected routes, not verified Google indexation. GA4, Search Console and GTM remain disconnected; no tracking script, consent collection, Google credentials or fake metrics are introduced. Google integration requires separate configuration and privacy review before enabling tracking.

## Contact & lead inbox
Localized contact and demo requests at `/contact/`, `/de/contact/`, `/fr/contact/`. Public submissions are **disabled by default** (`CMS_CONTACT_ENABLED=0`). Before enabling, verify the legal identity, provide an applicable privacy notice and legal pages, configure HTTPS and trusted proxies correctly, review retention and backups, and schedule `php bin/console cms:leads:purge` daily. The command removes inquiries older than 90 days and rate counters older than two days; no schedule is installed. Acknowledgement is not marketing consent. Submissions are stored privately; administrator-only inbox supports cursor pagination, status changes and confirmed deletion. Rate limit: five valid submissions per IP-derived HMAC per UTC hour, honeypot and bounded JSON validation. Reverse proxies without trusted proxy configuration may share one rate bucket; production edge throttling and abuse monitoring are still needed. No email, CRM forwarding, analytics tracking or legal compliance claim. Update the contact notice before activation.

## Notification center (development)
Contact and demo submissions enqueue confirmation and administrator alert records in the same DB transaction as the lead. Default CMS_MAIL_MODE=sandbox never sends emails; disabled skips queuing. Each job persists its original delivery mode, so a sandbox job cannot become live. Admin-only history shows latest 100 jobs without email addresses or message bodies. `php bin/console cms:notifications:process` processes up to 20 due jobs, claims rows using MySQL SKIP LOCKED and retries failures up to five attempts. Live mode requires explicit CMS_MAIL_MODE=live and valid SMTP DSN, sender and admin recipient; do not activate before privacy/abuse review and verified configuration. SMTP acceptance does not prove delivery, and failures after SMTP acceptance may duplicate emails. A process interrupted after claiming leaves a processing job for operator review; automatic recovery/reconciliation is not implemented. Lead deletion/purge cascades to notification history. No scheduled worker, Symfony Messenger, Twig engine, bounce tracking, or external provider is configured. The admin alert intentionally excludes visitor details. Contact submission remains disabled by default.

## Production infrastructure candidate
See `deploy/PRODUCTION.md`. Isolated Compose project `bro-world-enterprise`, PHP-FPM, loopback Nginx gateway, MySQL and persistent media. This is a production candidate, not an activated deployment. Run the new Production Smoke CI and verify free VPS memory/port availability before starting. Do not mix the development and production Compose stacks on port 8195. No existing Plesk document root is modified by the release scripts. Contact remains disabled and mail sandbox by default.

## Security & identity center
Authenticated `/api/admin/identity/me`, administrator-only account metadata and paginated audit events, and credential revocation by an administrator or the credential owner. Token hashes are never returned by these endpoints. CLI issuance/rotation records an operator audit event; operator CLI remains the recovery path if the last admin revokes access. The UI disconnect button clears the in-memory token but does not revoke it; explicit revoke disables it for future authentication. In-flight requests may finish. Credentials still expire after 24 hours; no persistent browser token, OIDC, Keycloak, MFA, or role editing UI has been added. Account list is capped at 500. Production and development Dockerfiles now install unzip for Composer archives; production smoke validation remains required.

## Keycloak OIDC candidate
See `deploy/KEYCLOAK.md`. Dedicated confidential client, authorization code with PKCE S256 and state, backend code exchange and live token introspection, strict issuer/audience/client checks and client-specific role mapping. Disabled without private configuration. No Keycloak instance or realm is changed. Browser access token stays in memory; no refresh or persistent session yet. Actual realm integration and production security testing remain required.

## Operations center
Administrator-only GET `/api/admin/operations` returns a current DB probe, content counters, registered media count/bytes, filesystem free space, notification state counts and oldest due timestamp, configuration flags and latest 50 maintenance receipts. It exposes no credentials, DSNs, filenames or visitor messages. Registered bytes are metadata totals, not a filesystem integrity scan; free space is the container-visible filesystem, not host RAM. OIDC configured is not an IdP health check. `cms:operations:record KIND STATUS REFERENCE` is an operator-only CLI, recording bounded references and pruning receipts older than 180 days when invoked. Backup and maintenance scripts record outcomes best-effort; release/rollback receipts can be entered manually after verification. A success receipt is not a restore test, and notification processor success is not a guarantee of individual delivery. No monitoring agent, host metrics, automatic deployment or timers are installed. Run CI and perform a real VPS preflight before activation.

## Unified release pipeline
`deploy/export-published.sh`, `deploy/build-release.sh`, `deploy/verify-candidate.sh`, `deploy/activate-candidate.sh` and read-only `deploy/preflight.sh` connect the five CMS snapshots to isolated static release candidates, checksums, SEO validation and explicit activation. See `deploy/PRODUCTION.md` for prerequisites. Snapshot consistency requires an operator-controlled publication freeze; no database-wide transactional export or signed artifact yet. Production CI tests candidate checksum tamper detection. Actual unified build with real CMS snapshots and activation on Strato remain unverified.

## Final release validation
Production Smoke CI now includes fresh database seeding, the five actual CMS export commands, isolated Next.js build and candidate activation in CI, with a downloadable validated-cms-release artifact on success. Use `deploy/init-production-env.sh` only for a new private configuration file and `deploy/verify-public.sh` after actual HTTPS activation. This does not deploy to Strato automatically. Static release directories are readable by the webserver after copying; operators must configure parent directory traversal and Plesk document root safely.

## Compact production candidate
`compose.compact.yaml` runs only CMS and gateway, using the existing external `bro-world-platform_default` network and a dedicated MySQL 8.0.33 database/user supplied by the operator. PHP-FPM uses one child, 320 MiB container limit; gateway limit 64 MiB. Never start both production variants simultaneously. The existing MySQL container is not managed by this Compose file. Do not reuse the generated standalone DATABASE_URL unchanged: configure a dedicated database and account first. Compact CI tests migrations and API against MySQL 8.0.33. Standalone backup script is not compatible with compact mode; dedicated database-only dump and media backup must be prepared before enabling writes. Existing maintenance/export scripts require adaptation or explicit compact compose commands. Shared network increases lateral exposure; dedicated SQL privileges are required. No host changes performed.

## OIDC short-lived session candidate
Encrypted HttpOnly cookie restores admin login after reload until access-token expiry (maximum one hour). No browser storage of access or refresh tokens. Explicit local logout clears the cookie. No refresh, server-side session revocation or global Keycloak logout yet. Real IdP and proxy testing required. Local emergency token remains supported.

## Server-side OIDC sessions
MySQL `cms_session` stores hashed opaque identifiers and encrypted access tokens. The browser receives a fixed-length Secure HttpOnly cookie; logout revokes its database record. Migration required, old cookie sessions must sign in again. `cms:sessions:purge` removes expired records; scheduling remains operator-managed. Automatic refresh and Keycloak global logout are separate future steps. CI exercises encryption, expiry, tamper rejection and revocation against the migrated database.

## Automatic OIDC refresh candidate
Server-side encrypted refresh credentials, proactive refresh within 60 seconds of access-token expiry, MySQL row lock serializes refresh and logout, refreshed identity revalidated against original actor, local idle limit 30 minutes and absolute cap 8 hours. No background browser polling. Refresh failure deletes the local session and requires login; transient IdP outages also require login. Existing sessions without refresh credentials remain short-lived. Migration required. Real Keycloak refresh integration and concurrency testing remain pending.

## Enterprise session management
Security & Identity lists active local CMS sessions with idle expiry, current-session indicator and revocation. Admins can revoke all listed local sessions; other users only their own. Explicit Enterprise SSO logout uses the configured realm end-session endpoint after local revocation; configure the exact post-logout redirect URI in Keycloak. No ID token hint is retained, so Keycloak confirmation may appear. This does not revoke all realm sessions or disable accounts. CI adds access checks; actual Keycloak browser validation remains pending.

## Compact backup candidate
See `deploy/COMPACT-BACKUP.md`. Database-only dump and media archive, private checksums, 14-day retention, shared maintenance lock, optional systemd daily backup and hourly session cleanup. Backup deliberately pauses only Enterprise API containers; public static content remains available. No automatic timer installation, offsite encryption or complete restore rehearsal yet.

## Controlled compact deployment
See deploy/COMPACT-DEPLOYMENT.md. Operator-approved exact main SHA, four CI gates, real production snapshot candidate, previous CMS image and static backup, compact data backup, migrations and public smoke tests. No automatic database rollback, atomic Plesk activation, or unattended deployment yet. Freeze writes and build frontend off VPS.

## Optional Enterprise monitoring
See deploy/monitoring/README.md for the private aggregate metrics listener, Prometheus job, alert rules and Grafana dashboard. No new persistent monitoring service. Shared network trust is required; HTTP request metrics and resource exporters remain future work.

## Publishing center
Admin-only release request queue, cancellation and operator-controlled build/deploy state. See deploy/PUBLISHING.md. Actual snapshot export, off-host build and controlled deployment are still operator-triggered; no web-accessible shell execution or automatic production runner.

## Isolated disaster recovery rehearsal
See deploy/COMPACT-BACKUP.md and deploy/rehearse-restore.sh. Restore trusted backup into disposable network-isolated MySQL and temporary media storage, verify critical tables, disable restored credentials, clean up. CI checks the restored seeded content count. Production recovery and per-file media reconciliation remain separate validation steps.

## Production acceptance
See deploy/ACCEPTANCE.md and deploy/accept-production.sh. Read-only public checks, mock-provider refresh integration and explicit manual production acceptance gates. No automatic production sign-off.

## Corporate experience V2
Shared visual foundations, reusable public components and migration conventions: [Corporate Design System](docs/CORPORATE-DESIGN-SYSTEM.md).

## Product Experience Studio V3
See [Product Experience Studio](docs/PRODUCT-EXPERIENCE-STUDIO.md) for localized project journeys, source boundaries and screenshot publication requirements.
