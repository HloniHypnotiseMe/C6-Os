# C6 Product Engineering Governance — Implementation Plan

- Document ID: C6-PEG-PLAN
- Version: 0.1.0
- Status: APPROVED DIRECTION — Phase 2 implementation in progress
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

## Phase 0 — Reconnaissance (completed from repository source review)

Observed:
- C6-Os main baseline: b48fbac53eb7ec8a5564a4d388c9a264a532144b.
- C6Group.AiOS main baseline: 6ea93fa16f3e2dfa694b45812c088430ac337175.
- C6 Build Entry v1 exists but does not require the six artifacts or RTM.
- spec_driven_development and project_execution are already registered.
- C6 QA charter, test matrix and claim-evidence contract exist.
- Mission Control already has hash-bound MissionPlan approval, STOP_ALL and phase evidence.
- A separate project specification approval/hash and requirement-linked mission admission are not yet evidenced in the inspected runtime files.

Exit: current-state and gap findings recorded. PASS.

## Phase 1 — Specification and design (direction approved; runtime identity items remain open)

Tasks:
1. Review and approve PRD, TRD, App Flow, UI Design Guide, Backend Schema and Implementation Plan.
2. Review RTM requirement IDs, priorities, acceptance criteria and verification methods.
3. Resolve all open decisions affecting architecture, storage, authorization and user experience.
4. Perform cross-document consistency audit.
5. Freeze the approved specification set and calculate its hash.

Exit: Product Owner approves exact specification-set hash. No implementation before this gate.

## Phase 2 — Canonical governance contract in C6-Os (IN PROGRESS)

Tasks:
1. Add a versioned product-engineering specification schema and artifact templates.
2. Extend the existing C6 Build Entry workflow to require all six artifacts and RTM.
3. Add deterministic structural and traceability validator.
4. Add specification-set manifest and SHA-256 calculation.
5. Add approval record contract and fail-closed validation.
6. Add tests for missing artifacts, malformed RTM, duplicate/unknown IDs, changed digest, stale approval and valid approval.
7. Register/reuse capabilities in the existing registry only where a genuine capability gap is proven.

Exit: C6-Os validator tests pass; build entry returns BLOCKED or READY_FOR_AUTHORIZATION with specification status and hash; it does not execute implementation.

## Phase 3 — Mission Control enforcement in C6Group.AiOS

Tasks:
1. Read the canonical C6-Os specification contract through the existing integration boundary.
2. Extend mission metadata to carry project ID, approved specification hash, source commit and requirement IDs.
3. Enforce project approval before mission approval/execution.
4. Reject stale hash, unknown/unapproved requirement IDs, missing evidence contract and revoked approvals.
5. Preserve existing MissionPlan hash approval, STOP_ALL, registered action allowlists and Win Ledger.
6. Add positive and negative API/state-machine tests.

Exit: unapproved or changed specification cannot enter execution; approved requirement-linked mission can complete only with existing evidence rules.

## Phase 4 — Mission Control interface

Tasks:
1. Audit existing dashboard components, design tokens and authentication.
2. Add project gate/status view using existing layout and styles.
3. Add artifact/RTM inspection and validation findings.
4. Add exact-hash approval/rejection view for authorized human Product Owner.
5. Add requirement-to-mission-to-evidence traceability view.
6. Add UI tests for draft, blocked, awaiting approval, approved, stale, QA and release states.

Exit: UI displays authoritative runtime state and cannot bypass backend authorization.

## Phase 5 — Independent QA and release readiness

Tasks:
1. Run repository test suite and CI.
2. Run structural validator and schema tests.
3. Run Mission Control positive/negative lifecycle tests.
4. Test stale approval and STOP_ALL paths.
5. Test evidence completeness and requirement traceability.
6. Perform authorized security and integration review.
7. Capture reproducible evidence and unresolved limitations.
8. Obtain explicit release decision.

Exit: all critical requirements verified; no unresolved critical defects; deployment/rollback evidence available.

## Phase 6 — Controlled rollout and adoption

Tasks:
1. Deploy to non-production/staging first if available.
2. Run one low-risk internal C6 project through the full gated workflow.
3. Verify logs, approval history and evidence persistence.
4. Only then make the workflow mandatory for new C6 builds.
5. Update C6-Os START-HERE and C6Group.AiOS START-HERE with exact invocation and enforcement behaviour.
6. Register reusable knowledge and record the verified outcome.

Exit: one end-to-end project completes the process in runtime; adoption gate is documented.

## Dependencies

- Phase 1 approval blocks material implementation.
- Phase 2 contract and validator precede Phase 3 runtime integration.
- Phase 3 API enforcement precedes Phase 4 UI approval controls.
- Phase 5 evidence precedes Phase 6 rollout.

## Stop conditions

Stop if canonical ownership is unclear, a second control plane is proposed, existing data could be overwritten, approval identity cannot be authenticated, a hash can be bypassed, a mission can execute without requirement linkage, or a critical test fails.

## Definition of done

A new project with missing or unapproved specifications is blocked. A complete and approved specification set produces a deterministic hash. Implementation missions are bound to that hash and approved requirement IDs. Existing Mission Control approval and evidence controls remain intact. Independent tests prove allowed and forbidden paths. A low-risk internal project completes the full lifecycle with reproducible evidence.