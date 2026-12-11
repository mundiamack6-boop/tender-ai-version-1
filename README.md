# BidGuard Zambia — Tender AI Workspace

A local-first progressive web app prototype for evidence-controlled tender responses and private business proposals in Zambia.

## What is implemented

- **Mode A / Mode B intake** with exact buyer/solicitation fields, deadline time zone, channel and validity.
- **Compliance audit** for formal tender eligibility, technical evidence and commercial submission checks; private proposals have a separate checklist.
- **Requirement matrix** generated from pasted or imported `.txt`, `.md` and `.csv` briefs. Each row has source, owner, evidence and status.
- **Evidence lock**: unsupported company, certificate, experience, dates and values render as `[MISSING / VERIFY: exact item]` instead of being invented.
- **Controlled drafting** using the required Mode A / Mode B response structures.
- **Commercial offer** with ZMW line-item arithmetic, explicit VAT treatment and a rate input that must be supplied/verified by the user.
- **Submission pack** with administrative, technical and commercial pre-flight checklists.
- **Readiness score and gates**: a score is informational; critical blockers still prevent export when the setting is enabled.
- **PWA support** through a web manifest and service worker; workspace data persists in browser local storage.
- **Export** to a standalone HTML response after the quality gate is cleared.

## Run locally

From this directory, serve the files over HTTP (service workers do not run from `file://`):

```bash
python -m http.server 4173
```

Then open `http://localhost:4173` in a browser. To install it as a PWA, use the browser's install option while on localhost or HTTPS.

## Public indexing and LLM files

The repository now includes `sitemap.xml`, `robots.txt`, `llms.txt` and `llms-full.txt` configured for the live GitHub Pages origin `https://mundiamack6-boop.github.io/tender-ai-version-1/`. A sitemap and robots file do not protect private data; keep workspaces and future API routes behind authentication.

## Rate limits

The static client applies a local convenience limit of 20 controlled draft generations per 24 hours in the current browser. This is not a security boundary. `rate-limits.json` defines the recommended production budgets for AI assistance and document extraction, and `server-rate-limit.mjs` provides a dependency-free Express-style reference middleware. Production enforcement must use authenticated user keys plus IP/burst controls and a distributed store at the API gateway or edge.

## GitHub Pages deployment

The app is a static site and is configured to deploy to `https://mundiamack6-boop.github.io/tender-ai-version-1/` through GitHub Pages Actions. Keep the repository root as the publishing directory. For a custom domain later, update the canonical host consistently in `sitemap.xml`, `robots.txt` and any future canonical metadata. Keep the `manifest.webmanifest` and `sw.js` paths relative so the app works under the repository subpath.

## Important product boundary

This is a front-end prototype with a deterministic/no-AI fallback. It does not connect to an AI provider, e-GP portal, document parser, tax service or secure cloud vault. A production version must add an approved backend with document parsing, versioned Zambia rule packs, secure access control, encryption, audit logs and a provider-abstracted AI assist layer. AI suggestions should land as **Suggested** and require human acceptance; they should never write directly to evidence or create numbers.

The app targets measurable requirement coverage and no-fabrication controls; it does not guarantee a tender award or legal/regulatory compliance.
