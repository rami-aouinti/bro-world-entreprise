# Production acceptance gates
Run bash deploy/accept-production.sh after controlled deployment. It expects Enterprise OIDC enabled and exactly six approved solution entries per locale. It makes read-only public requests; does not sign in, modify CMS, or validate all Shop behavior. Private routes should return 403/404. A Plesk custom fallback returning 200 requires investigation, not bypassing this gate.
Before sign-off:
- Browser: sign in with authorized Enterprise account, verify role, refresh page, use CMS; check after access-token expiry with activity within idle limit; verify session revocation from another session, local logout and realm logout. Set exact post-logout URI in Keycloak. Never paste passwords or tokens into reports.
- CMS: verify media preview, appearance, navigation, pages and publishing center with an approved test change; do not overwrite existing production content.
- Verify compact backup manually and run isolated restore on a separate machine. Check media records against files and retain encrypted offsite copies.
- Verify Prometheus target, dashboard and alert configuration; ensure metrics not publicly exposed.
- Verify Shop checkout/authentication and portfolio separately; public HTTP status is only a smoke test.
- Record exact release SHA, UTC date, operator and actual results. Do not mark manual checks passed from CI alone.
CI adds mock-provider refresh integration against real MySQL, including token replacement, duplicate sequential read, revocation and failure handling. It does not simulate simultaneous requests or actual Keycloak browser authentication.
