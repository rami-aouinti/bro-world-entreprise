# Corporate Experience V2 — final engineering audit
## Verified baseline
Commit 0abdeb71ba6487381c76bcd3a1b9957ae1adcddb passed Website CI (48689612246), CMS CI (48689612241), Compact Production CI (48689612240) and Production Smoke CI (48689612226). This is evidence for that commit only, not for subsequent changes.
## Audit changes
- Unified the English, German and French solution portfolio, including availability labels and CMS content/SEO overrides.
- Added responsive portfolio coverage, heading hierarchy improvements, and linked quality reports to the CMS-snapshot release build.
- Release candidates now require a quality report covering 54 routes (48 indexed, six legal drafts), without errors, in addition to the SEO report and file checksums.
## Release gates
- Require all four CI workflows to pass for the exact proposed release SHA.
- Legal approval is a blocking prerequisite. Six legal draft pages are not complete notices; noindex does not make them compliant. Complete and review the operator and privacy disclosures before public rollout. Keep contact disabled until approved.
- Review actual screenshots before adding to the currently empty showcase. No fabricated assets.
- Verify light/dark, EN/DE/FR, mobile and desktop manually; perform authenticated admin login, content editing, session and publication checks in a safe environment.
- Measure real production LCP/INP/CLS and conduct a full accessibility review. Automated checks are not WCAG certification.
- Verify the live five CMS snapshot checksums against the candidate. Never overwrite editorial changes with seed data.
- Use the existing manual compact deployment runbook, backup, smoke and rollback plan after explicit operator approval. Do not start automatic CD or touch shared services.
- Review dependency lockfiles and third-party design-reference licensing; these remain open.
## Current release decision
Not approved for public deployment. The new audit commit must pass CI; legal information, manual review and operator approval remain outstanding.
