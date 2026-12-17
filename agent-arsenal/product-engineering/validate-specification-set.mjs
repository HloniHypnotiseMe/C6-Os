#!/usr/bin/env node
/**
 * C6 Product Engineering specification-set validator.
 * Deterministic structural/traceability gate; it does not perform semantic approval.
 */
import { createHash } from "node:crypto";
import { readFile, access } from "node:fs/promises";
import { resolve, relative } from "node:path";
import { createRequire } from "node:module";
const require = createRequire(new URL("../mcp-server/package.json", import.meta.url));
const { parse: parseYAML } = require("yaml");

export const CONTRACT_VERSION = "C6-PRODUCT-ENGINEERING/v1";
export const REQUIRED_ARTIFACTS = Object.freeze({
  PRD: "PRD.md",
  TRD: "TRD.md",
  APP_FLOW: "APP-FLOW.md",
  UI_DESIGN_GUIDE: "UI-DESIGN-GUIDE.md",
  BACKEND_SCHEMA: "BACKEND-SCHEMA.md",
  IMPLEMENTATION_PLAN: "IMPLEMENTATION-PLAN.md",
  REQUIREMENTS_TRACEABILITY_MATRIX: "REQUIREMENTS-TRACEABILITY-MATRIX.yaml",
});
const DOCUMENT_IDS = Object.keys(REQUIRED_ARTIFACTS).filter((id) => id !== "REQUIREMENTS_TRACEABILITY_MATRIX");
const VALID_STATUSES = new Set(["DRAFT", "PROPOSED", "READY_FOR_REVIEW", "APPROVED", "IMPLEMENTED", "VERIFIED", "BLOCKED", "DEFERRED"]);
const VALID_PRIORITIES = new Set(["MUST", "SHOULD", "COULD"]);

const sha256 = (value) => createHash("sha256").update(value).digest("hex");

export function hashSpecificationManifest(manifest) {
  return sha256(JSON.stringify(manifest));
}

function metadata(text, key) {
  const match = text.match(new RegExp("^\\s*(?:[-*]\\s*)?" + key + ":\\s*(.+?)\\s*$", "mi"));
  return match?.[1]?.replace(/^["']|["']$/g, "").trim() ?? null;
}
function headings(text) {
  return new Set([...text.matchAll(/^#{1,3}\s+(.+?)\s*$/gm)].map((m) => m[1].trim().toLowerCase()));
}
function hasFrontmatterOrMetadata(text) {
  return /^---\s*\n/m.test(text) || /Document ID:/i.test(text);
}

export async function validateSpecificationSet({
  repo = process.cwd(),
  specDir = "agent-arsenal/product-engineering",
  projectId = null,
  targetRepository = null,
  targetRef = null,
  sourceCommit = null,
} = {}) {
  const root = resolve(repo);
  const directory = resolve(root, specDir);
  const errors = [];
  const warnings = [];
  const artifacts = [];
  const documents = {};

  for (const [artifactId, filename] of Object.entries(REQUIRED_ARTIFACTS)) {
    const path = resolve(directory, filename);
    try {
      await access(path);
      const content = await readFile(path, "utf8");
      if (!content.trim()) {
        errors.push({ code: "EMPTY_ARTIFACT", artifact_id: artifactId, path: relative(root, path) });
        continue;
      }
      if (artifactId !== "REQUIREMENTS_TRACEABILITY_MATRIX") {
        if (!hasFrontmatterOrMetadata(content)) errors.push({ code: "MISSING_METADATA", artifact_id: artifactId, path: relative(root, path) });
        const id = metadata(content, "Document ID");
        if (id && !id.startsWith("C6-PEG-")) errors.push({ code: "INVALID_DOCUMENT_ID", artifact_id: artifactId, value: id });
        if (![...headings(content)].some((h) => h.length >= 3)) errors.push({ code: "MISSING_SECTIONS", artifact_id: artifactId });
        documents[artifactId] = content;
      } else {
        let parsed;
        try { parsed = parseYAML(content); }
        catch (error) {
          errors.push({ code: "INVALID_RTM_YAML", message: error.message });
          continue;
        }
        documents[artifactId] = { content, parsed };
      }
      artifacts.push({ artifact_id: artifactId, path: relative(root, path).replaceAll("\\\\", "/"), content_digest: sha256(content) });
    } catch {
      errors.push({ code: "MISSING_ARTIFACT", artifact_id: artifactId, path: relative(root, path).replaceAll("\\\\", "/") });
    }
  }

  const rtm = documents.REQUIREMENTS_TRACEABILITY_MATRIX?.parsed;
  if (rtm) {
    if (!rtm.project || typeof rtm.project !== "object") errors.push({ code: "RTM_PROJECT_REQUIRED" });
    else {
      if (projectId && rtm.project.id !== projectId) errors.push({ code: "PROJECT_ID_MISMATCH", expected: projectId, actual: rtm.project.id });
      if (targetRepository && rtm.project.repository !== targetRepository) errors.push({ code: "TARGET_REPOSITORY_MISMATCH", expected: targetRepository, actual: rtm.project.repository });
      if (targetRef && rtm.project.branch !== targetRef) errors.push({ code: "TARGET_REF_MISMATCH", expected: targetRef, actual: rtm.project.branch });
    }
    if (!Array.isArray(rtm.requirements) || rtm.requirements.length === 0) errors.push({ code: "RTM_REQUIREMENTS_REQUIRED" });
    else {
      const seen = new Set();
      for (const item of rtm.requirements) {
        if (!item || typeof item !== "object") { errors.push({ code: "INVALID_REQUIREMENT_ROW" }); continue; }
        const id = String(item.id || "").trim();
        if (!id) errors.push({ code: "REQUIREMENT_ID_REQUIRED" });
        else if (seen.has(id)) errors.push({ code: "DUPLICATE_REQUIREMENT_ID", requirement_id: id });
        else seen.add(id);
        if (!VALID_PRIORITIES.has(item.priority)) errors.push({ code: "INVALID_REQUIREMENT_PRIORITY", requirement_id: id || null });
        if (!String(item.statement || "").trim()) errors.push({ code: "REQUIREMENT_STATEMENT_REQUIRED", requirement_id: id || null });
        if (!DOCUMENT_IDS.includes(item.source)) errors.push({ code: "UNKNOWN_REQUIREMENT_SOURCE", requirement_id: id || null, source: item.source });
        if (!Array.isArray(item.design_refs) || item.design_refs.some((ref) => !DOCUMENT_IDS.includes(ref))) errors.push({ code: "INVALID_DESIGN_REFERENCES", requirement_id: id || null });
        if (!Number.isInteger(item.implementation_phase) || item.implementation_phase < 1) errors.push({ code: "INVALID_IMPLEMENTATION_PHASE", requirement_id: id || null });
        if (!String(item.verification || "").trim()) errors.push({ code: "VERIFICATION_REQUIRED", requirement_id: id || null });
        if (!VALID_STATUSES.has(item.status)) errors.push({ code: "INVALID_REQUIREMENT_STATUS", requirement_id: id || null, status: item.status });
        if (!String(item.acceptance_criteria || "").trim()) errors.push({ code: "ACCEPTANCE_CRITERIA_REQUIRED", requirement_id: id || null });
        if (!String(item.implementation_task || "").trim()) errors.push({ code: "IMPLEMENTATION_TASK_REQUIRED", requirement_id: id || null });
      }
    }
    if (!rtm.approval || rtm.approval.required !== true) errors.push({ code: "APPROVAL_CONTRACT_REQUIRED" });
  }

  const runtimeRepository = rtm?.project?.runtime_repository || rtm?.project?.repository || null;
  const runtimeRef = rtm?.project?.runtime_ref || rtm?.project?.branch || null;
  if (!runtimeRepository || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(runtimeRepository)) {
    errors.push({ code: "INVALID_RUNTIME_REPOSITORY" });
  }
  if (!runtimeRef || typeof runtimeRef !== "string" || runtimeRef.length > 255) {
    errors.push({ code: "INVALID_RUNTIME_REF" });
  }

  const manifest = {
    contract: CONTRACT_VERSION,
    project_id: projectId || rtm?.project?.id || null,
    target_repository: targetRepository || rtm?.project?.repository || null,
    target_ref: targetRef || rtm?.project?.branch || null,
    runtime_repository: runtimeRepository,
    runtime_ref: runtimeRef,
    source_commit: sourceCommit || null,
    artifacts: artifacts.sort((a, b) => a.artifact_id.localeCompare(b.artifact_id)),
  };
  const specificationSetHash = hashSpecificationManifest(manifest);
  return {
    status: errors.length ? "BLOCKED" : "STRUCTURALLY_VALID",
    contract: CONTRACT_VERSION,
    repository: root,
    specification_directory: directory,
    specification_set_hash: specificationSetHash,
    manifest,
    artifacts,
    requirement_count: Array.isArray(rtm?.requirements) ? rtm.requirements.length : 0,
    errors,
    warnings,
    semantic_review: "NOT_PERFORMED",
    product_owner_approval: "NOT_VERIFIED",
    implementation_admission: "BLOCKED_PENDING_APPROVAL",
  };
}

if (import.meta.url === new URL(process.argv[1], "file:").href) {
  const args = process.argv.slice(2);
  const get = (name, fallback = null) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : fallback; };
  const result = await validateSpecificationSet({
    repo: get("--repo", process.cwd()),
    specDir: get("--spec-dir", "agent-arsenal/product-engineering"),
    projectId: get("--project-id"),
    targetRepository: get("--target-repository"),
    targetRef: get("--target-ref"),
    sourceCommit: get("--source-commit", process.env.GITHUB_SHA || null),
  });
  console.log(JSON.stringify(result, null, 2));
  if (result.status !== "STRUCTURALLY_VALID") process.exitCode = 1;
}
