# C6 Product Engineering Governance

Status: DRAFT — Product Owner approval required before implementation.

This package defines the proposed build gate for new C6 products and material product changes. It extends the canonical C6 Build Entry workflow and the existing C6Group.AiOS Mission Control runtime.

## Required specification pack

1. [Product Requirements Document](PRD.md)
2. [Technical Requirements Document](TRD.md)
3. [Application Flow](APP-FLOW.md)
4. [UI Design Guide](UI-DESIGN-GUIDE.md)
5. [Backend Schema](BACKEND-SCHEMA.md)
6. [Implementation Plan](IMPLEMENTATION-PLAN.md)
7. [Requirements Traceability Matrix](REQUIREMENTS-TRACEABILITY-MATRIX.yaml) — required companion to the six documents.

## Approval rule

No implementation work may begin from this package until:
- all six documents and the RTM are complete;
- structural validation passes;
- cross-document consistency review passes;
- open decisions affecting scope, architecture, security, data or authority are resolved;
- the Product Owner approves the exact specification-set hash.

Changing any required artifact or the RTM changes the specification-set hash and invalidates the previous approval.

## Ownership

- C6-Os: canonical governance contract, templates, validator and capability resolution.
- C6Group.AiOS: runtime admission, Mission Control integration, dashboard and execution evidence.
- Product Owner: business intent and final human approval.
- Independent QA: verification status and evidence quality.

## Current state

- Repository reconnaissance: completed from source review.
- Specification pack: drafted, version 0.1.0.
- Cross-document review: initial review completed; see CROSS-DOCUMENT-REVIEW.md.
- Product Owner approval: pending.
- Implementation: not started.
