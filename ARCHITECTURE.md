# Tender AI Version 1 — Architecture

## Product position

Tender AI Version 1 is an evidence-first bid assurance workbench for Zambia-based businesses. It is intentionally not a free-form “winning tender” chatbot. The canonical product chain is:

```text
Buyer brief / tender pack
        ↓
Requirement ledger
        ↓
Evidence records + verification status
        ↓
Quality gates
        ↓
Rubric-mirrored controlled draft
        ↓
Commercial reconciliation
        ↓
Human sign-off and export
```

The app targets measured completeness and traceability. It does not guarantee award, legal compliance or a procurement outcome.

## Version 1 modules

### 1. Intake & mode setup

Captures:

- Formal tender response (Mode A) or private proposal (Mode B).
- Company identity, buyer/client, reference, deadline and time zone.
- Submission channel, validity, delivery location and business objective.
- Brief text, technical capability and relevant experience supplied by the user.

### 2. Compliance audit

Mode A includes prompts for the solicitation/addenda, PACRA records, annual returns, ZRA, VAT treatment, NAPSA, ZPPA/e-GP category alignment, sector licences, experience, personnel, specifications, workplan, price schedule, security, financial proof and signatory authority. Mode B uses a separate proposal completeness checklist.

Every item is `critical`, `verify` or `passed`. The app does not verify external certificates; the owner marks an evidence item verified after checking the source document.

### 3. Requirement ledger

Each brief line becomes a requirement row with:

- Stable ID.
- Source text and source anchor.
- Response evidence.
- Owner.
- Status: unanswered, needs evidence or mapped.

The denominator is visible so a high percentage cannot hide missed clauses.

### 4. Controlled drafting

Mode A renders:

1. Cover Letter / Letter of Bid.
2. Executive Summary.
3. Company Profile & Relevant Track Record.
4. Technical Approach, Methodology & Work Plan.
5. Key Personnel.
6. Commercial Offer & Price Schedule.
7. Submission Checklist & Attachments Index.

Mode B renders:

1. Executive Summary.
2. Understanding of Requirements.
3. Proposed Solution, Scope & Timeline.
4. Why Work With Us.
5. Pricing & Commercial Terms.
6. Next Steps.

Unsupported values become `[MISSING / VERIFY: exact item]` tags.

### 5. Commercial offer

Price lines are the single source for ZMW line totals. VAT treatment and VAT rate are explicit user inputs; no statutory rate is assumed. Payment, delivery, warranty and validity terms remain visible as missing until supplied.

### 6. Submission pack

Administrative, technical and commercial pre-flight checks are shown with owners and status. Export is blocked by default while critical gaps remain or readiness is below the internal gate.

## Assurance gates

- **G0 — Bid / no-bid:** eligibility and qualification gaps identified before effort is spent.
- **G1 — Ledger review:** source text dispositioned and human-reviewed before drafting.
- **G2 — Evidence:** mandatory evidence supplied, current and checked against submission date.
- **G3 — No unbound claims:** material facts, certificates, experience and numbers are bound or tagged.
- **G4 — Numbers:** price schedule and all rendered figures reconcile.
- **G5 — Rubric mirror:** buyer criteria drive the response outline; inferred criteria are marked for verification.
- **G6 — Submission fidelity:** forms, files, naming, channel and instructions mapped to the checklist.
- **G7 — Human sign-off:** an authorised person reviews, signs and owns the final submission.

Hard-gate principle: a single unresolved mandatory item can block a bid regardless of the percentage score.

## Data model

```text
Workspace
 ├─ mode, buyer, reference, deadline, channel
 ├─ briefText
 ├─ Requirements[]
 │   ├─ source text, owner, status, evidence
 │   └─ source anchor
 ├─ AuditItems[]
 │   ├─ category, severity, status, source
 ├─ Prices[]
 │   ├─ item, quantity, unit, rate, VAT treatment
 └─ Checklist[]
```

The production data model should add an Evidence Vault and canonical claim objects:

```text
Requirement → Evidence Record → Claim → Response Section
```

A claim without an evidence reference is a verification tag, not a factual claim.

## Deployment boundary

The delivered PWA is static and local-first:

- Browser local storage for prototype workspaces.
- Service worker for offline shell caching.
- No live AI provider.
- No document parser.
- No e-GP/ZPPA connector.
- No secure multi-user vault.
- No automatic submission.

Future AI assistance must be provider-abstracted and suggestion-only. It must never write directly to evidence, set a requirement to addressed, mint a number or remove a verification tag without human acceptance and an audit record.

## Security and privacy direction

Before real bid documents are stored in a hosted system, add authenticated access, encryption at rest and in transit, audit logs, retention controls, consent and a documented review of applicable Zambian data-protection obligations. Robots files are not access control. Public hosting must never contain private bid evidence or customer documents.
