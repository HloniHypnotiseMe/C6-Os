# C6 Product Engineering Governance — Technical Requirements Document

- Document ID: C6-PEG-TRD
- Version: 0.1.0
- Status: DRAFT — awaiting Product Owner review
- Canonical governance: HloniHypnotiseMe/C6-Os
- Runtime: HloniHypnotiseMe/C6Group.AiOS

## 1. Architecture decision

Extend the existing C6 Build Entry workflow in C6-Os and the existing Mission Control runtime in C6Group.AiOS. Do not create a parallel registry, approval engine, mission orchestrator, evidence ledger or dashboard.

## 2. Existing verified source assets

C6-Os:
- START-HERE.md — canonical build and repository reconnaissance procedure.
- agent-arsenal/registry/capabilities.yaml — includes project_execution and spec_driven_development.
- agent-arsenal/workflows/C6-BUILD-ENTRY.md and c6-build-entry.mjs — current build admission workflow.
- agent-arsenal/quality/QUALITY-ASSURANCE-CHARTER.md and TEST-MATRIX.yaml — independent QA contract and suites.
- agent-arsenal/registry/quality-assurance.yaml — QA authority, triggers and permissions.
- agent-arsenal/registry/claim-evidence-contract.yaml — claim lifecycle and evidence requirements.
- agent-arsenal/router/suggest.mjs — existing capability resolver.

C6Group.AiOS:
- START-HERE.md — runtime ownership and integration rules.
- mission_control/model.py — MissionPlan and MissionPhase, including deterministic plan hash.
- mission_control/controller.py — DRAFT, AWAITING_APPROVAL, APPROVED, EXECUTING, STOPPED and COMPLETED lifecycle; hash-bound approval and phase evidence.
- mission_control/planner.py and orchestrator.py — bounded planning and execution.
- dashboard/server.py and dashboard/ — existing API and UI surface.
- win_engine.py and win_executor.py — existing evidence-backed Win Ledger and bounded action boundary.
- governance/C6-OS-INTEGRATION.yaml — canonical registry references and ownership rules.

## 3. Logical architecture

Product idea/change
  -> C6 Build Entry (C6-Os)
  -> repository and capability reconnaissance
  -> specification-set manifest
  -> six artifacts + RTM
  -> structural validation
  -> human cross-document review
  -> human approval bound to specification hash
  -> requirement-linked MissionPlan (C6Group.AiOS)
  -> existing mission-plan approval and bounded execution
  -> independent QA and evidence
  -> release decision

C6-Os defines the reusable contract and validator. C6Group.AiOS consumes the contract and enforces runtime admission. The existing mission-plan hash remains distinct from the specification-set hash: one binds product intent; the other binds the executable mission.

## 4. Specification artifact contract

Required artifact IDs:
- PRD
- TRD
- APP_FLOW
- UI_DESIGN_GUIDE
- BACKEND_SCHEMA
- IMPLEMENTATION_PLAN
- REQUIREMENTS_TRACEABILITY_MATRIX (required companion, not counted as one of the six)

Each artifact has: artifact_id, title, version, status, project_id, owner, source_ref, content_digest, created_at, updated_at, reviewer and change_summary. Exact fields will be finalized in the machine-readable schema.

## 5. Hash and approval contract

- Normalize manifest data using a deterministic canonical serialization.
- Compute SHA-256 for each artifact's exact committed content.
- Sort artifact entries by artifact_id.
- Compute the specification_set_hash from the canonical manifest containing project identity, C6-Os specification repository/ref, companion runtime repository/ref, artifact IDs, versions and content digests.
- Approval record binds project_id, specification_set_hash, source commit, both repository/ref pairs, approver identity, approval timestamp and decision.
- Any changed required artifact, RTM, project scope, specification target ref or runtime target ref creates a new hash and requires re-validation/re-approval.
- Never store secrets or sensitive credentials in the manifest or artifacts.

## 6. Runtime admission contract

An implementation mission must include:
- project_id;
- specification_set_hash;
- approved source commit/ref;
- one or more requirement_ids;
- implementation target repository/ref, selected only from the approved runtime repository/ref;
- implementation objective and end state;
- definition of done;
- risk and requested permissions;
- required evidence.

Admission fails closed if the project approval is missing, revoked, superseded, mismatched or cannot be verified. It also fails if a requirement ID is unknown, deferred, blocked or not approved for implementation.

After project admission, Mission Control's existing plan-hash approval still applies. The project approval does not authorize arbitrary actions or bypass STOP_ALL, registered action allowlists or high-risk approval boundaries.

## 7. Validation layers

1. Structural: required files, front matter/metadata, required sections, IDs, YAML/JSON validity, link and reference integrity.
2. Traceability: every approved requirement maps to acceptance criteria, affected flow/UI/data, implementation task and verification.
3. Consistency review: human/independent agent checks contradictions across six documents and RTM; automated heuristics may assist but cannot self-approve.
4. Authorization: Product Owner approval bound to the computed specification hash. The approver must hold an authenticated Mission Workspace OIDC session and present a C6 Group bearer token whose introspected account email matches the OIDC session email; the current C6 Group role must be ADMIN and the user ID must be server-allowlisted.
5. Runtime: Mission Control verifies the approved project manifest and requirement references before mission execution.
6. QA: existing C6 QA charter and claim-evidence contract govern test outcomes and claims.

## 8. Integration and deployment constraints

- Read canonical C6-Os contracts at runtime using the existing C6-OS integration path.
- Do not duplicate canonical YAML registries into C6Group.AiOS.
- Do not add a new database until a repository/runtime audit proves existing persistence is insufficient.
- Preserve existing authentication, dashboard authorization, mission storage, STOP_ALL and Win Executor boundaries.
- Do not expose a new public endpoint or deploy a new service as part of the first implementation increment.
- No production mutation without explicit release authorization.

## 9. Quality and observability

Record validation result, validator version, artifact digests, approval decision, mission references, QA outcomes, evidence references, timestamps and actor. Use existing status vocabulary: PASS, FAIL, BLOCKED_EXTERNAL, UNTESTED, VERIFIED and LIVE with the meanings in the C6 QA charter.

## 10. Technical acceptance

- Deterministic hash tests produce the same result for the same canonical manifest in C6-Os JavaScript and C6Group.AiOS Python.
- A MissionPlan targeting a different runtime repository/ref is rejected.
- Any artifact mutation changes the specification hash.
- Missing approval, mismatched hash and unknown requirement IDs fail closed.
- Existing Mission Control lifecycle and STOP_ALL tests continue to pass.
- No second registry/dashboard/mission engine is introduced.
- API/UI integration tests prove the runtime consumes the canonical contract.