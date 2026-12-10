# Bro World Enterprise — production runbook

## Preflight
Check `free -h`, `df -h`, `docker stats --no-stream`, `ss -ltnp` and existing Plesk domain configuration. The candidate limits the CMS to 448 MiB, gateway to 64 MiB and MySQL to 640 MiB (limits are not guarantees of sufficient capacity). Do not start if insufficient headroom. Port 8195 must be unused. Production uses new named volumes; do not assume development data is migrated.

## Configuration and start
Copy production.env.example outside the checkout with mode 0600. Set random secrets and a MySQL DSN pointing to database:3306/enterprise with URL-encoded credentials. Keep contact disabled and email sandbox. From the repository root:

```bash
export CMS_ENV_FILE=/absolute/private/enterprise.env
docker compose --env-file "$CMS_ENV_FILE" -f compose.production.yaml config --quiet
docker compose --env-file "$CMS_ENV_FILE" -f compose.production.yaml up -d --build
docker compose --env-file "$CMS_ENV_FILE" -f compose.production.yaml exec -T cms php bin/console doctrine:migrations:migrate --no-interaction
curl -fsS http://127.0.0.1:8195/health/ready
```

Generate individual admin credentials using cms:admin:issue-token. Never store plaintext credentials in Git. For now credentials expire after 24 hours; OIDC remains pending.

## Static release
Build in a clean workspace or use the verified Website CI artifact from the exact selected commit. CMS publishing requires exporting approved snapshots and running the matching preparation scripts before build. Run SEO checks, then explicitly set RELEASE_ROOT to a new dedicated directory owned by the subscription user, BUILD_DIR to the validated out directory, and RELEASE_ID to a unique release identifier. Run bash deploy/activate-static.sh. Configure only bro-world.de in Plesk to use the current symlink and the example proxy directives; verify Apache config and HTTPS before enabling traffic. The scripts do not change Plesk automatically. Roll back static content using bash deploy/rollback-static.sh. This does not roll back database migrations, API images or published settings.

## Maintenance and backup
During an agreed maintenance window stop ingress/writes and notification processing, then use CMS_ENV_FILE and BACKUP_DIR (private absolute paths) with bash deploy/backup.sh. Check SHA256SUMS and test restoration in a separate environment. Backups contain personal information; encrypt, restrict access and define retention/offsite policy. Restore is deliberately manual and must target a verified isolated database and media volume first.

Configure operator-managed cron/systemd after validation, using maintenance.sh notifications and maintenance.sh purge. Do not schedule live SMTP or enable contact before legal/privacy and anti-abuse review. Avoid overlapping runs (flock). No timers are installed by this repository.

## Limitations
No automated VPS access, certificate changes, production secrets, database rollback, disaster recovery validation, container image pinning or dependency lockfiles yet. Reverse proxy IP trust must be configured and tested before enabling contact. Nginx is a loopback FastCGI gateway, not the public TLS endpoint. Monitor container health, memory, disk, logs and notification processing. Never run compose down -v on production.

## Unified publishing pipeline
After all content is explicitly published, freeze CMS publication during export. Use a private, new SNAPSHOT_DIR and CMS_ENV_FILE with `bash deploy/export-published.sh`. All 18 solution translations must be published (the existing validator deliberately rejects incomplete or extra solution records). Use a clean committed checkout, Node 22, and a new private CANDIDATE_DIR with `bash deploy/build-release.sh`. This builds in an isolated git archive, validates all five snapshots, runs tests/typecheck/build/SEO, and retains only the static site, commit and checksum manifests, and SEO report. Run `bash deploy/verify-candidate.sh` to detect altered or unexpected files. Explicitly activate with `bash deploy/activate-candidate.sh` and unique RELEASE_ID plus RELEASE_ROOT/CMS_ENV_FILE. Candidate directories must be writable only by trusted operators; checksums are not signatures. Activation receipt proves local symlink change only. Verify HTTPS manually. Dependencies are not locked; clean builds are not yet reproducible. Run `bash deploy/preflight.sh` on the VPS before deployment. Build on a separate machine with adequate RAM rather than competing with production services; transfer the candidate securely if needed. No automatic remote deployment is installed.

## First activation checklist
Run read-only preflight and review existing workloads. For a fresh isolated database only, generate a new private environment using `CMS_ENV_FILE=/absolute/private/enterprise.env bash deploy/init-production-env.sh`. Never regenerate credentials for existing volumes. Verify the exact commit's three CI results, including the end-to-end CMS candidate artifact. CI candidate contains demo seed content and default branding only; do not use it as a substitute for exporting later production edits. Use the private config and start the isolated stack, then migrate and inspect readiness. Obtain approved initial content before running `cms:content:seed --publish`. Configure Plesk only after checking subscription ownership, current root, symlink permissions, and existing custom proxy rules. After activation run `bash deploy/verify-public.sh`. Keep contact disabled and email sandbox until the legal and operational review. No automatic production changes are performed.

## Compact mode maintenance
Use `deploy/COMPACT-BACKUP.md` instead of standalone backup/maintenance scripts for the shared MySQL architecture. Review and test before installing timers. Coordinate deployment and manual CLI writes with the backup maintenance window.
