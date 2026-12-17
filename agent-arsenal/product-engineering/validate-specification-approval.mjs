#!/usr/bin/env node
/**
 * Server-side approval contract helpers.
 * authenticatedPrincipal MUST come from verified Mission Control authentication,
 * never from request-body fields or a caller-supplied approval record.
 */
import { randomUUID } from "node:crypto";

export const APPROVAL_CONTRACT = "C6-PRODUCT-ENGINEERING/v1";
const HASH_RE = /^[a-f0-9]{64}$/;
const COMMIT_RE = /^[a-f0-9]{40,64}$/;

function isoDate(value) {
  return typeof value === "string" && Number.isFinite(Date.parse(value));
}

export function validateSpecificationApproval({
  record,
  expected,
  authenticatedPrincipal
} = {}) {
  const errors = [];
  if (!record || typeof record !== "object" || Array.isArray(record)) {
    return { valid: false, errors: ["APPROVAL_RECORD_REQUIRED"] };
  }
  if (!expected || typeof expected !== "object") errors.push("EXPECTED_SPECIFICATION_REQUIRED");
  if (!authenticatedPrincipal || typeof authenticatedPrincipal !== "object") errors.push("AUTHENTICATED_PRINCIPAL_REQUIRED");

  const principal = authenticatedPrincipal || {};
  const wanted = expected || {};
  if (!principal.verified) errors.push("PRINCIPAL_NOT_AUTHENTICATED");
  if (typeof principal.subject !== "string" || !principal.subject.trim()) errors.push("PRINCIPAL_SUBJECT_REQUIRED");
  if (typeof principal.issuer !== "string" || !principal.issuer.trim()) errors.push("PRINCIPAL_ISSUER_REQUIRED");
  if (!Array.isArray(principal.roles) || !principal.roles.includes("PRODUCT_OWNER")) errors.push("PRODUCT_OWNER_ROLE_REQUIRED");
  if (typeof principal.auth_method !== "string" || !principal.auth_method.trim()) errors.push("AUTHENTICATION_METHOD_REQUIRED");
  if (!isoDate(principal.authenticated_at)) errors.push("AUTHENTICATION_TIME_REQUIRED");

  if (record.schema_version !== "1.0") errors.push("INVALID_APPROVAL_SCHEMA_VERSION");
  if (record.contract !== APPROVAL_CONTRACT) errors.push("INVALID_APPROVAL_CONTRACT");
  if (!["APPROVE", "REJECT"].includes(record.decision)) errors.push("INVALID_APPROVAL_DECISION");
  if (!record.approval_id || typeof record.approval_id !== "string") errors.push("APPROVAL_ID_REQUIRED");

  for (const field of ["project_id", "target_repository", "target_ref", "source_commit", "specification_set_hash"]) {
    if (!wanted[field] || record[field] !== wanted[field]) errors.push(`SPECIFICATION_${field.toUpperCase()}_MISMATCH`);
  }
  if (!COMMIT_RE.test(record.source_commit || "")) errors.push("INVALID_SOURCE_COMMIT");
  if (!HASH_RE.test(record.specification_set_hash || "")) errors.push("INVALID_SPECIFICATION_HASH");

  if (!record.approver || record.approver.subject !== principal.subject) errors.push("APPROVER_SUBJECT_MISMATCH");
  if (!record.approver || record.approver.issuer !== principal.issuer) errors.push("APPROVER_ISSUER_MISMATCH");
  if (!record.approver || record.approver.role !== "PRODUCT_OWNER") errors.push("APPROVER_ROLE_MISMATCH");
  if (!record.authentication || record.authentication.method !== principal.auth_method) errors.push("AUTHENTICATION_METHOD_MISMATCH");
  if (!record.authentication || record.authentication.authenticated_at !== principal.authenticated_at) errors.push("AUTHENTICATION_CONTEXT_MISMATCH");
  if (!isoDate(record.decided_at)) errors.push("DECISION_TIMESTAMP_REQUIRED");
  if (isoDate(record.decided_at) && isoDate(principal.authenticated_at) && Date.parse(record.decided_at) < Date.parse(principal.authenticated_at)) errors.push("DECISION_PRECEDES_AUTHENTICATION");

  return {
    valid: errors.length === 0,
    errors,
    implementation_admission: errors.length ? "BLOCKED" : record.decision === "APPROVE" ? "ELIGIBLE_FOR_MISSION_PLAN_APPROVAL" : "REJECTED"
  };
}

/** Construct a server-owned record from the verified auth principal. */
export function createSpecificationApprovalRecord({
  expected,
  decision,
  authenticatedPrincipal,
  decidedAt = new Date().toISOString()
} = {}) {
  const principal = authenticatedPrincipal || {};
  const record = {
    schema_version: "1.0",
    approval_id: randomUUID(),
    contract: APPROVAL_CONTRACT,
    decision,
    project_id: expected?.project_id,
    target_repository: expected?.target_repository,
    target_ref: expected?.target_ref,
    source_commit: expected?.source_commit,
    specification_set_hash: expected?.specification_set_hash,
    approver: {
      subject: principal.subject,
      issuer: principal.issuer,
      role: "PRODUCT_OWNER"
    },
    authentication: {
      method: principal.auth_method,
      authenticated_at: principal.authenticated_at
    },
    decided_at: decidedAt
  };
  const validation = validateSpecificationApproval({ record, expected, authenticatedPrincipal });
  if (!validation.valid) {
    const error = new Error("Specification approval rejected: " + validation.errors.join(", "));
    error.code = "INVALID_SPECIFICATION_APPROVAL";
    error.validation = validation;
    throw error;
  }
  return record;
}
