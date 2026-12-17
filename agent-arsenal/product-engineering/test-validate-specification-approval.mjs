import assert from "node:assert/strict";
import {
  createSpecificationApprovalRecord,
  validateSpecificationApproval
} from "./validate-specification-approval.mjs";

const expected = {
  project_id: "sample_project",
  target_repository: "example/org",
  target_ref: "main",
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
assert.ok(validateSpecificationApproval({ record, expected, authenticatedPrincipal: { ...principal, subject: "attacker" } }).errors.includes("APPROVER_SUBJECT_MISMATCH"));
assert.ok(validateSpecificationApproval({ record, expected, authenticatedPrincipal: { ...principal, roles: ["ENGINEER"] } }).errors.includes("PRODUCT_OWNER_ROLE_REQUIRED"));
assert.ok(validateSpecificationApproval({ record, expected, authenticatedPrincipal: { ...principal, verified: false } }).errors.includes("PRINCIPAL_NOT_AUTHENTICATED"));
assert.ok(validateSpecificationApproval({ record, expected: { ...expected, specification_set_hash: "c".repeat(64) }, authenticatedPrincipal: principal }).errors.includes("SPECIFICATION_SPECIFICATION_SET_HASH_MISMATCH"));
assert.throws(() => createSpecificationApprovalRecord({ expected, decision: "APPROVE", authenticatedPrincipal: { ...principal, verified: false }, decidedAt }), /Specification approval rejected/);
assert.throws(() => createSpecificationApprovalRecord({ expected, decision: "APPROVE", authenticatedPrincipal: { ...principal, roles: ["ENGINEER"] }, decidedAt }), /Specification approval rejected/);
const rejected = createSpecificationApprovalRecord({ expected, decision: "REJECT", authenticatedPrincipal: principal, decidedAt });
assert.equal(validateSpecificationApproval({ record: rejected, expected, authenticatedPrincipal: principal }).implementation_admission, "REJECTED");
console.log("C6 Product Engineering approval-record tests: PASS");
