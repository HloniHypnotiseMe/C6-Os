# C6 Product Engineering Governance — Implementation Plan

- Document ID: C6-PEG-PLAN
- Version: 0.1.1
- Status: CANONICAL CONTRACT IMPLEMENTATION IN PROGRESS — runtime identity blocker open
- Branch: feature/c6-product-engineering-governance

## Objective

Extend the existing C6 Build Entry and Mission Control path so a product or material change cannot enter implementation until six specification artifacts and the RTM have passed validation, cross-document review and human approval bound to their exact content.

## Delivery principles

- C6-Os remains canonical for governance and reusable contracts.
- C6Group.AiOS remains the runtime and Mission Control surface.
- Reuse the current capability resolver, build-entry workflow, MissionPlan hash approval, evidence ledger and QA charter.
- Do not introduce a second registry, mission engine, dashboard, database or deployment service.
- No production deployment before explicit release approval.
- Every task carries requirement IDs, tests and evidence references.

## Phase 0 — Reconnaissance (completed)

- C6-Os baseline and existing Build Entry, capability resolver, QA charter and evidence contracts inspected.
- C6Group.AiOS MissionPlan, MissionController, dashboard server, dashboard UI, Dockerfile and auth tests inspected.
- MissionPlan canonical hash and atomic JSON-file persistence confirmed from source.
- Existing dashboard API auth bypasses authentication when `C6_DASHBOARD_TOKEN` is empty; when configured, it is one shared token, not a verified human identity or role.
- Existing `/api/missions/approve` accepts a mission ID and plan hash; the route does not independently authenticate an approver identity.
- No verified OIDC/session principal provider was found in the inspected runtime files. This is a hard blocker for Product Owner approval endpoints.

## Phase 1 — Specification and design (direction accepted; formal runtime approval not yet recorded)

The six artifacts and RTM are present. Structural validation has passed on commit `ca3dc7c574fd81ae639524ecfb55fa3a5e96f702` (GitHub Actions run 50007184043). Semantic review and authenticated approval remain separate gates.

## Phase 2 — Canonical governance contract in C6-Os (IN PROGRESS)

Implemented:
1. Versioned six-artifact + RTM specification contract.
2. C6 Build Entry v2 fail-closed structural admission.
3. Deterministic artifact manifest and SHA-256 specification-set hash.
4. Strict specification approval JSON Schema.
5. Approval helper that binds project, repository, target ref, source commit and spec hash to a separately supplied verified principal.
6. Approval helper regression tests for valid approval, wrong identity, missing authentication, wrong role, stale hash/ref and rejection.

Verification:
- Structural validator and Build Entry tests: PASS, run 50007184043.
- Approval helper tests: PASS in GitHub Actions run 50009152781, including malformed/forged record, identity, role, stale scope and timestamp negatives.

Remaining:
- Exercise the CI command with the exact GitHub source commit supplied to the validator.
- Add full JSON Schema validation to CI using a pinned dependency or an existing validator.
- Add further validator cases for deterministic hash stability, project/ref mismatch, unknown design references and missing acceptance criteria.

## Phase 3 — Mission Control enforcement in C6Group.AiOS (BLOCKED ON AUTHENTICATED IDENTITY)

Tasks:
1. Establish a verified human identity provider and role mapping in Mission Control.
2. Make sensitive approval routes fail closed; shared dashboard token alone is not a human identity.
3. Read the canonical C6-Os contract through the existing integration boundary and pin its version.
4. Extend MissionPlan metadata to carry project ID, approved specification hash, source commit and requirement IDs; include these fields in the canonical mission hash.
5. Verify a server-created approval record against the authenticated principal and current specification manifest before MissionPlan approval.
6. Reject stale hash, unknown/unapproved requirement IDs, wrong target ref, missing evidence contract and revoked approvals.
7. Preserve existing MissionPlan hash approval, STOP_ALL, registered action allowlists and Win Ledger.
8. Add positive and negative API/state-machine tests.

No Product Owner approval route or runtime admission bypass will be implemented until a real authenticated principal is available.

## Phase 4 — Mission Control interface

Reuse the existing dashboard and design tokens only after authentication and runtime contracts are verified. Display artifact completeness, RTM traceability, exact hash, approval state, blockers and evidence. UI state must never be treated as backend authorization.

## Phase 5 — Independent QA and release readiness

Run all repository tests and CI; validate the approval schema; exercise positive/negative Mission Control lifecycle, stale approval, STOP_ALL, evidence completeness and requirement traceability; perform authorized security review; capture reproducible evidence; obtain explicit release decision.

## Phase 6 — Controlled rollout and adoption

Stage first if available. Dogfood this governance capability through the full gated workflow. Verify approval history, persistence and evidence. Only then make the workflow mandatory for new C6 builds. Production deployment remains a separate release decision.

## Stop conditions

Stop if canonical ownership is unclear, a second control plane is proposed, existing data could be overwritten, approval identity cannot be authenticated, a hash can be bypassed, a mission can execute without requirement linkage, or a critical test fails.

## Definition of done

A new project with missing or unapproved specifications is blocked. A complete and approved specification set produces a deterministic hash. Authenticated approval binds that hash to project/repository/ref/source commit. Implementation missions are bound to the same hash and approved requirement IDs. Existing Mission Control approval and evidence controls remain intact. Independent tests prove allowed and forbidden paths. A low-risk internal project completes the full lifecycle with reproducible evidence.
