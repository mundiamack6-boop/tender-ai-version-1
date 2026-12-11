# Tender AI Version 1 — Deployment Plan

## Current target

- Repository: `mundiamack6-boop/tender-ai-version-1`
- Visibility: public
- Hosting: GitHub Pages
- Canonical site: `https://mundiamack6-boop.github.io/tender-ai-version-1/`
- Publishing model: GitHub Actions Pages artifact

## Release contents

The root of the Pages artifact must contain:

- `index.html`
- `styles.css`
- `app.js`
- `manifest.webmanifest`
- `sw.js`
- `robots.txt`
- `sitemap.xml`
- `llms.txt`
- `llms-full.txt`

The repository also carries the product documentation, rate-limit reference and deployment workflow. No `preview.png` or local workspace data belongs in the public site.

## GitHub Pages flow

1. Push to `main`.
2. `.github/workflows/pages.yml` checks out the repository.
3. `actions/configure-pages` prepares the Pages context.
4. `actions/upload-pages-artifact` uploads the repository root.
5. `actions/deploy-pages` publishes the artifact to the `github-pages` environment.
6. Confirm the deployment URL and then test the PWA shell, manifest and service worker.

The current workflow is intentionally static; it has no build dependency or server runtime.

## Go-live verification checklist

### Repository

- [ ] Repository is public or Pages access is available for the chosen visibility.
- [ ] `main` contains the current source and workflow.
- [ ] GitHub Actions is enabled.
- [ ] Pages is configured to use GitHub Actions.
- [ ] No bid documents, certificates, credentials, local storage exports or private customer information are committed.

### Site

- [ ] `index.html` loads at the canonical project URL.
- [ ] Install prompt or browser install option is available.
- [ ] `manifest.webmanifest` returns a successful response.
- [ ] `sw.js` registers from the project subpath.
- [ ] Refresh works on the project path.
- [ ] Mobile layout and keyboard focus are usable.
- [ ] `sitemap.xml`, `robots.txt`, `llms.txt` and `llms-full.txt` are reachable.
- [ ] Sitemap `<loc>` exactly matches the canonical project URL.

### Product safety

- [ ] Evidence lock remains enabled.
- [ ] Missing values render as verification tags.
- [ ] Critical gaps block export.
- [ ] No statutory rate, certificate, experience, client, date or price is invented.
- [ ] Rate limits are not represented as secure API protection until a backend is deployed.

## Rate-limit deployment plan

The static app applies a browser-local convenience budget to controlled draft generation. That protects against accidental loops only. It can be cleared or bypassed and is not an abuse-control boundary.

Before enabling a hosted AI or document API:

1. Authenticate every request with a user or service identity.
2. Apply per-user limits from `rate-limits.json`.
3. Apply IP and burst limits at the edge.
4. Add payload-size and timeout limits for document extraction.
5. Use a distributed counter store; do not rely on in-memory counters across instances.
6. Return `429` with `Retry-After`, `RateLimit-Limit`, `RateLimit-Remaining` and `RateLimit-Reset`.
7. Log rate-limit decisions without logging tender content or credentials.
8. Add separate budgets for AI assistance, document parsing, export and authentication.

`server-rate-limit.mjs` is a reference middleware only; it is not a production distributed implementation.

## Rollback

- Revert the last commit on `main` or redeploy a known-good commit through GitHub Actions.
- If the service worker serves stale assets, increment the cache name in `sw.js` and redeploy.
- Do not delete user browser local storage as part of a deployment rollback.

## Next production phases

### Phase 1 — Safe hosted foundation

- Secure backend and authentication.
- Encrypted evidence vault.
- Versioned Zambia rule packs with effective dates and reviewer ownership.
- Document upload and text extraction with human acceptance.
- Server-side rate limiting and audit logs.

### Phase 2 — Team workflow

- Workspace roles and approvals.
- Claim-level evidence binding.
- Immutable sign-off and export audit log.
- Clarification register and post-submission debrief.

### Phase 3 — Assisted intelligence

- Provider-abstracted AI suggestions.
- Rubric extraction suggestions.
- Conflict detection across forms and prices.
- Human-controlled DOCX/PDF assembly.

Never add automatic e-GP submission or a “win probability” claim without a separate security, legal, procurement and reliability review.
