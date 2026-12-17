# C6 Product Engineering Governance — UI Design Guide

- Document ID: C6-PEG-UI
- Version: 0.1.0
- Status: DRAFT — awaiting Product Owner review
- UI owner: C6Group.AiOS
- Canonical governance: C6-Os

## 1. Design principle

Extend the existing C6 Mission Control dashboard. Do not create a separate dashboard, visual identity, navigation shell or design system. Before changing UI, inspect the current dashboard implementation and its established styles, responsive rules, authentication and component patterns. The Product Engineering Gate must show the authenticated Mission Workspace OIDC email and verified C6 Group email match; approval controls remain disabled until the OIDC session, current ADMIN role and server-side user-ID allowlist checks pass.

## 2. Cross-repository scope

Display the C6-Os specification repository/ref and the companion C6Group.AiOS runtime repository/ref as separate scope fields. Both are included in the approval hash; the MissionPlan target must match the approved runtime scope.

## 3. Experience goals

- Make the current project gate unmistakable.
- Show what is complete, missing, blocked, awaiting approval or verified.
- Make the next required action obvious.
- Keep specification content and evidence inspectable.
- Separate AI-generated recommendations from human approval decisions.
- Make stale approvals and scope changes visible.
- Avoid presenting repository presence or a green unit test as production proof.

## 3. Information hierarchy

1. Project identity and desired business outcome.
2. Current lifecycle gate and status.
3. Required specification artifacts and RTM.
4. Validation findings and unresolved decisions.
5. Approval hash and Product Owner decision.
6. Requirement-linked implementation missions.
7. QA results, evidence and release decision.
8. Audit timeline.

## 4. Required component behaviour

- Gate status: DRAFT, RECON, SPECIFICATION, VALIDATION, AWAITING_APPROVAL, APPROVED, IMPLEMENTING, QA, RELEASE_BLOCKED, RELEASED, SUPERSEDED.
- Artifact row: document ID, title, version, owner, status, digest prefix and last updated time.
- Requirement row: requirement ID, priority, acceptance criteria, linked artifacts, mission/task, test and evidence status.
- Finding: severity, source references, description, responsible owner and resolution state.
- Approval panel: exact specification-set hash, source commit, scope summary, approver, timestamp, approve/reject action and rejection reason.
- Mission panel: project ID, specification hash, requirement IDs, MissionPlan hash, phase state and evidence.
- QA panel: PASS, FAIL, BLOCKED_EXTERNAL, UNTESTED, VERIFIED and LIVE must remain distinct.
- Audit timeline: actor, action, object, previous/new state, timestamp and evidence reference.

## 5. Interaction rules

- Approval actions require explicit human interaction and authenticated authorization.
- The approval button is disabled unless all required gates pass.
- Any digest/hash change immediately displays APPROVAL_STALE and blocks mission admission.
- An AI agent cannot approve its own specification pack.
- Mission execution controls continue to respect existing STOP_ALL and permission boundaries.
- A user can inspect the underlying artifact and evidence before approving.
- Errors explain the exact blocker and how to resolve it.

## 6. Visual system

No new colour palette, font family, icon set or spacing scale is prescribed in this draft. The implementation team must inspect and reuse the existing C6 dashboard design tokens and components. The final screen-by-screen design specification must record actual token names and examples discovered in source. Do not invent a new design system to fill missing information.

## 7. Responsive and accessibility requirements

- Existing dashboard breakpoints and navigation behaviour are preserved.
- Status is communicated with text and not colour alone.
- Keyboard navigation and visible focus are supported.
- Form labels, validation messages and accessible names are present.
- Dense RTM tables provide a usable narrow-screen layout without hiding requirement IDs or status.
- Hashes and identifiers are copyable and displayed without truncation that prevents inspection.

## 8. Acceptance

- User can identify the current gate and next action without opening logs.
- User can inspect all six artifacts and RTM.
- User can see exactly why approval is blocked.
- User can distinguish specification approval from mission approval and release approval.
- Stale approval is visible and prevents implementation admission.
- Existing authentication and dashboard access controls remain intact.
- UI tests cover empty, draft, blocked, awaiting approval, approved, stale, implementing, failed QA and released states.