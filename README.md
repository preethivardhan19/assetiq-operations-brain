# AssetIQ Operations Brain

Phase 2 prototype for ET AI Hackathon 2.0, Problem Statement 8: **AI for Industrial Knowledge Intelligence: Unified Asset & Operations Brain**.

AssetIQ is a browser-based prototype that demonstrates how an industrial plant can unify maintenance records, OEM manuals, SOPs, inspection reports, MOCs, quality NCRs, and compliance evidence into one queryable intelligence layer.

## Why This Problem

Problem 8 is a strong hackathon choice because it can be demonstrated end-to-end with a credible working prototype:

- RAG-style answers with source citations.
- Knowledge graph links across assets, failures, procedures, and regulations.
- Maintenance RCA and predicted work queue.
- Compliance gap detection and audit evidence packaging.
- Field-friendly UI that works without private industrial system access.

## Run Locally

Open `index.html` in a browser. No build step or backend is required.

For a local server:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Prototype Scope

The current prototype uses synthetic industrial records so the demo is safe to share publicly. It simulates:

- Document ingestion and entity extraction.
- Retrieval over a plant knowledge corpus.
- Confidence-scored answers with citations.
- Knowledge graph navigation.
- Maintenance and RCA recommendations.
- Compliance gap list and generated audit package.

## Architecture

```mermaid
flowchart LR
  A[Plant documents] --> B[OCR and parsers]
  B --> C[Entity extraction]
  C --> D[Knowledge graph]
  C --> E[RAG index]
  D --> F[Maintenance RCA agent]
  E --> G[Expert copilot]
  D --> H[Compliance agent]
  F --> I[Work queue]
  G --> J[Cited answers]
  H --> K[Audit evidence pack]
```

## Suggested Demo Flow

1. Open the Command view and ask: `Why is P-204 showing repeated seal failures and what should the next shift do?`
2. Show citations from the work order, OEM manual, and SOP.
3. Open Knowledge Graph and click `P-204`, `Dry-run`, and `Factory Act`.
4. Open Maintenance and show the predicted work queue.
5. Open Compliance and generate the audit evidence package.
6. Open Ingestion and upload a small text file mentioning `P-204` or `MOC-226` to show entity extraction.

## Submission Notes

The hackathon asks for:

- Detailed document: see `docs/submission.md`.
- Demo video: record the demo flow above in 3-4 minutes.
- GitHub URL: push this repository to GitHub and submit the repo link.
- Additional files: include this README and screenshots if desired.
