# C6 Product Engineering Governance — Application Flow

- Document ID: C6-PEG-APP-FLOW
- Version: 0.1.0
- Status: DRAFT — awaiting Product Owner review
- Surface: existing C6 Mission Control

## 1. Actors

Product Owner, Product Analyst, Architect, UX Designer, Data Architect, Engineering Agent, Independent QA, Release Authority.

Before Product Owner approval, the user signs in through Mission Workspace OIDC and presents an active C6 Group bearer token. Mission Control verifies the current ADMIN role and server-side user-ID allowlist, and requires the OIDC session email to match the C6 Group account email.

## 2. Repository scope

This first dogfood project is cross-repository: C6-Os owns the canonical specification/validator contract, while C6Group.AiOS owns the Mission Control runtime implementation. The specification review and approval screen must display both repository/ref pairs, and the implementation mission must target the approved runtime pair.

## 3. Primary journey: new product or material change

1. Start Build: user submits objective, product/repository, target branch, business outcome, risk and constraints.
2. Reconnaissance: Build Entry checks target START-HERE, C6-Os contracts, prior build knowledge, repository structure, tests and reusable capabilities.
3. Scope classification: classify as new product, feature, change, defect, integration or research-only.
4. Specification workspace: create the six required artifacts and RTM in DRAFT state.
5. Structural validation: validate required artifacts, metadata, sections, IDs, references and syntax.
6. Cross-document review: reviewer checks PRD↔TRD, PRD↔App Flow, App Flow↔UI, requirements↔schema, and implementation plan↔RTM.
7. Resolve findings: return to DRAFT with named blockers and owners. No implementation admission.
8. Ready for approval: all mandatory checks pass; display exact artifact versions, source commit and specification-set hash.
9. Product Owner decision: approve or reject the exact hash. Rejection records reasons; approval creates an immutable approval record.
10. Create implementation mission: select approved requirement IDs; generate bounded MissionPlan with tasks, dependencies, DoD, risks and evidence requirements.
11. Mission Control approval: use the existing plan-hash approval flow. Project approval does not replace mission approval.
12. Execute: registered workers execute approved phases and record evidence.
13. Independent QA: test acceptance criteria, regressions, integration and security as applicable.
14. Defect loop: failed criteria create linked corrective tasks; material scope/spec changes invalidate affected approval.
15. Release decision: show verified evidence, blockers, known limitations and rollback/readiness evidence. Human release authority approves production release.
16. Close and learn: register reusable knowledge, lessons and evidence; update the Win Ledger where applicable.

## 3. Change journey

1. Submit change request with reason and affected capability.
2. Resolve impacted requirement IDs and affected artifacts.
3. Classify change as non-material editorial, material specification change, or implementation-only correction within approved scope.
4. Any change to a required artifact, RTM, approved scope or target ref changes the specification-set hash and makes the prior approval stale.
5. Revalidate and obtain Product Owner approval for the new hash before admitting new implementation missions. A change may be classified as editorial or material for impact reporting, but neither classification bypasses hash integrity.
6. Implementation-only corrections may proceed only when they remain within approved requirements and mission scope; they must not silently alter the approved specification artifacts.
7. Link all new missions, tests and evidence to the current approved specification version.

## 4. Required screens/states in the existing dashboard

- Project/Build Overview: objective, owner, repository/ref, risk, current gate and next action.
- Specification Pack: six artifact statuses, versions, owners and content links.
- Traceability: requirement IDs and links to artifacts, flows, data, tasks and tests.
- Validation Findings: errors, warnings, conflicts, severity, owner and resolution.
- Approval Review: exact hash, commit, scope summary, approver decision and timestamp.
- Mission Execution: linked mission ID, requirement IDs, plan approval state, phase status and evidence.
- QA & Release: test outcomes, evidence references, unresolved defects, release recommendation and human decision.
- Audit History: immutable timeline of changes, validation, approvals, missions and evidence.

## 5. Blocking and recovery paths

- Missing repository START-HERE or required C6 knowledge: BLOCKED at reconnaissance.
- Missing specification artifact or RTM: BLOCKED at structural validation.
- Conflicting requirements or unresolved critical review finding: RETURN_TO_DRAFT.
- Rejected approval: REJECTED; implementation remains blocked.
- Hash mismatch or changed artifact: APPROVAL_STALE; revalidate and reapprove.
- Unknown/unapproved requirement ID: MISSION_BLOCKED.
- STOP_ALL active: execution blocked by existing Mission Control.
- External QA dependency unavailable: BLOCKED_EXTERNAL, never silently PASS.
- Test failure: FAIL with linked evidence and corrective task.
- Missing release evidence: RELEASE_BLOCKED.

## 6. Completion path

A project is not complete merely because documents exist or a mission is marked complete. It must satisfy approved requirements, have reproducible QA evidence, resolve release blockers and receive the required release decision.