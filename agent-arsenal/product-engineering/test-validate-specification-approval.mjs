import assert from "node:assert/strict";
import {
  createSpecificationApprovalRecord,
  validateSpecificationApproval
} from "./validate-specification-approval.mjs";

const expected = {
  project_id: "sample_project",
  target_repository: "example/org",
  target_ref: "main",
  runtime_repository: "example/runtime",
  runtime_ref: "feature/runtime",
  source_commit: "a".repeat(40),
  specification_set_hash: "b".repeat(64)
};
const principal = {
  verified: true,
  subject: "user-123",
  issuer: "c6-mission-control",
  roles: ["PRODUCT_OWNER"],
  auth_method: "oidc_session",
  authenticated_at: "2026-12-01T10:00:00.000Z"
};
const decidedAt = "2026-12-01T10:01:00.000Z";

const record = createSpecificationApprovalRecord({ expected, decision: "APPROVE", authenticatedPrincipal: principal, decidedAt });
assert.equal(validateSpecificationApproval({ record, expected, authenticatedPrincipal: principal }).valid, true);
assert.equal(validateSpecificationApproval({ record, expected: { ...expected, target_ref: "release" }, authenticatedPrincipal: principal }).valid, false);
assert.equal(validateSpecificationApproval({ record, expected: { ...expected, runtime_ref: "feature/other" }, authenticatedPrincipal: principal }).valid, false);
assert.ok(validateSpecificationApproval({ record, expected, authenticatedPrincipal: { ...principal, subject: "attacker" } }).errors.includes("APPROVER_SUBJECT_MISMATCH"));
assert.ok(validateSpecificationApproval({ record, expected, authenticatedPrincipal: { ...principal, roles: ["ENGINEER"] } }).errors.includes("PRODUCT_OWNER_ROLE_REQUIRED"));
assert.ok(validateSpecificationApproval({ record, expected, authenticatedPrincipal: { ...principal, verified: false } }).errors.includes("PRINCIPAL_NOT_AUTHENTICATED"));
assert.ok(validateSpecificationApproval({ record, expected: { ...expected, specification_set_hash: "c".repeat(64) }, authenticatedPrincipal: principal }).errors.includes("SPECIFICATION_SPECIFICATION_SET_HASH_MISMATCH"));
assert.throws(() => createSpecificationApprovalRecord({ expected, decision: "APPROVE", authenticatedPrincipal: { ...principal, verified: false }, decidedAt }), /Specification approval rejected/);
assert.throws(() => createSpecificationApprovalRecord({ expected, decision: "APPROVE", authenticatedPrincipal: { ...principal, roles: ["ENGINEER"] }, decidedAt }), /Specification approval rejected/);
const rejected = createSpecificationApprovalRecord({ expected, decision: "REJECT", authenticatedPrincipal: principal, decidedAt });
assert.equal(validateSpecificationApproval({ record: rejected, expected, authenticatedPrincipal: principal }).implementation_admission, "REJECTED");

assert.ok(validateSpecificationApproval({ record: { ...record, forged_by_client: true }, expected, authenticatedPrincipal: principal }).errors.includes("APPROVAL_RECORD_SHAPE_INVALID"));
assert.ok(validateSpecificationApproval({ record: { ...record, decided_at: "tomorrow" }, expected, authenticatedPrincipal: principal }).errors.includes("DECISION_TIMESTAMP_REQUIRED"));
assert.ok(validateSpecificationApproval({ record: { ...record, decided_at: "2099-01-01T00:00:00.000Z" }, expected, authenticatedPrincipal: principal }).errors.includes("DECISION_TIMESTAMP_IN_FUTURE"));
assert.ok(validateSpecificationApproval({ record, expected, authenticatedPrincipal: { ...principal, authenticated_at: "not-a-date" } }).errors.includes("AUTHENTICATION_TIME_REQUIRED"));

console.log("C6 Product Engineering approval-record tests: PASS");
