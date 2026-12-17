# C6 Product Engineering Governance — Backend Schema

- Document ID: C6-PEG-BACKEND
- Version: 0.1.0
- Status: DRAFT — awaiting Product Owner and Architecture review

## 1. Persistence decision

This document defines the logical contract, not an instruction to create a new database. C6-Os owns versioned governance contracts and templates. C6Group.AiOS already persists MissionPlan state through its existing controller. Before choosing physical storage, audit current deployment volumes, persistence paths, backup/restore and concurrency behaviour. Reuse existing persistence where it safely fits. Do not introduce a database or service without a proven gap and approved TRD change.

## 2. Logical entities

### Project
- project_id: stable unique identifier
- name: human-readable project name
- product_id: C6 product identifier
- repository: owner/name
- target_ref: C6-Os specification branch or commit
- runtime_repository: owner/name of the companion runtime implementation repository
- runtime_ref: exact runtime implementation branch or commit
- objective: intended outcome
- risk_level: low, controlled or high
- owner_id: accountable Product Owner
- lifecycle_status: DRAFT, RECON, SPECIFICATION, VALIDATION, AWAITING_APPROVAL, APPROVED, IMPLEMENTING, QA, RELEASE_BLOCKED, RELEASED, SUPERSEDED
- created_at, updated_at

### SpecificationArtifact
- artifact_id: PRD, TRD, APP_FLOW, UI_DESIGN_GUIDE, BACKEND_SCHEMA or IMPLEMENTATION_PLAN
- project_id
- version
- status: DRAFT, READY_FOR_REVIEW, APPROVED, SUPERSEDED
- repository_path
- source_commit
- content_digest: SHA-256 of exact committed content
- owner_id, reviewer_id
- created_at, updated_at
- change_summary

### Requirement
- requirement_id: stable ID such as PEG-FR-001
- project_id
- source_artifact_id
- description
- priority: MUST, SHOULD or COULD
- acceptance_criteria
- verification_method
- status: PROPOSED, APPROVED, IMPLEMENTED, VERIFIED, BLOCKED or DEFERRED
- risk_level
- owner_id

### TraceabilityLink
- link_id
- project_id
- requirement_id
- target_type: artifact, flow, screen, data_entity, api_contract, mission, task, test or evidence
- target_ref
- relationship
- created_at

### SpecificationSet
- specification_set_id
- project_id
- version
- artifact_digests: ordered map of required artifact IDs to content digests
- rtm_digest
- target_repository
- target_ref
- runtime_repository
- runtime_ref
- source_commit
- specification_set_hash
- validation_status
- created_at

### SpecificationApproval
- approval_id
- project_id
- specification_set_id
- specification_set_hash
- source_commit
- runtime_repository
- runtime_ref
- approver_id
- decision: APPROVED or REJECTED
- decision_reason
- decided_at
- revoked_at, revocation_reason

### ImplementationMissionLink
- project_id
- specification_set_hash
- mission_id
- mission_plan_hash
- requirement_ids
- implementation_target_repository
- implementation_target_ref
- created_at

### EvidenceRecord
- evidence_id
- project_id
- requirement_id
- mission_id
- evidence_type
- evidence_ref
- outcome: PASS, FAIL, BLOCKED_EXTERNAL, UNTESTED, VERIFIED or LIVE
- environment
- verifier_id
- recorded_at
- notes

## 3. Relationships

- Project 1:N SpecificationArtifact.
- Project 1:N Requirement.
- Project 1:N SpecificationSet.
- SpecificationSet 1:N SpecificationApproval.
- Project 1:N ImplementationMissionLink.
- Requirement N:M traceability targets through TraceabilityLink.
- Requirement 1:N EvidenceRecord.
- Mission 1:N EvidenceRecord.

## 4. Integrity rules

- Each required artifact ID occurs exactly once per specification-set version.
- RTM requirement IDs are unique within a project and stable across revisions where meaning is unchanged.
- Every approved requirement has measurable acceptance criteria and a verification method.
- Every implementation mission references the current approved specification-set hash and targets only the approved runtime repository/ref.
- Every mission task references at least one approved requirement ID.
- Evidence records reference known requirements and mission IDs.
- Approval records are append-only; rejection, revocation and supersession do not overwrite history.
- Hashes are calculated from canonical manifest data and exact content digests.
- Secrets, access tokens, passwords and private customer data must not be stored in specification metadata.

## 5. API contract candidates

Exact routes must be reconciled against existing dashboard/server.py before implementation. Candidate operations:
- create/read project;
- create/read/update specification artifact;
- validate specification set;
- submit specification set for review;
- approve/reject specification set;
- read approval and current hash;
- create implementation mission from approved requirement IDs;
- read traceability and evidence;
- register QA outcome;
- supersede specification set.

No endpoint names or physical database tables are approved by this draft.

## 6. Migration and concurrency

- Prefer append-only version records and atomic writes.
- Use optimistic concurrency with source commit and content digests.
- Reject stale updates rather than silently overwriting.
- Ensure concurrent approvals cannot approve different hashes as current.
- Preserve existing MissionPlan storage compatibility.
- Any physical migration requires backup, rollback and migration tests.

## 7. Security

- Product Owner approval must be authenticated and authorized.
- Agents may draft, validate and submit; they cannot self-approve.
- Read/write permissions are separated by artifact, approval and execution operation.
- Audit events are tamper-evident within the existing C6 evidence model.
- Tenant isolation is required before customer-facing multi-tenant exposure; first-release internal scope must not imply customer readiness.