import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { validateSpecificationSet, REQUIRED_ARTIFACTS, hashSpecificationManifest } from "./validate-specification-set.mjs";


const hashVector = {
  contract: "C6-PRODUCT-ENGINEERING/v1",
  project_id: "sample_project",
  target_repository: "example/org",
  target_ref: "main",
  runtime_repository: "example/runtime",
  runtime_ref: "feature/runtime",
  source_commit: "a".repeat(40),
  artifacts: [
    { artifact_id: "APP_FLOW", path: "agent-arsenal/product-engineering/APP-FLOW.md", content_digest: "1".repeat(64) },
    { artifact_id: "BACKEND_SCHEMA", path: "agent-arsenal/product-engineering/BACKEND-SCHEMA.md", content_digest: "2".repeat(64) },
    { artifact_id: "IMPLEMENTATION_PLAN", path: "agent-arsenal/product-engineering/IMPLEMENTATION-PLAN.md", content_digest: "3".repeat(64) },
    { artifact_id: "PRD", path: "agent-arsenal/product-engineering/PRD.md", content_digest: "4".repeat(64) },
    { artifact_id: "REQUIREMENTS_TRACEABILITY_MATRIX", path: "agent-arsenal/product-engineering/REQUIREMENTS-TRACEABILITY-MATRIX.yaml", content_digest: "5".repeat(64) },
    { artifact_id: "TRD", path: "agent-arsenal/product-engineering/TRD.md", content_digest: "6".repeat(64) },
    { artifact_id: "UI_DESIGN_GUIDE", path: "agent-arsenal/product-engineering/UI-DESIGN-GUIDE.md", content_digest: "7".repeat(64) },
  ],
};
assert.equal(hashSpecificationManifest(hashVector), "6f7b49b248b467ad9d333e772b3eda0fa915e278ef6e8f51177b1af0361216e4", "cross-language manifest hash vector must remain stable");

const root = await mkdtemp(join(tmpdir(), "c6-peg-"));
const specDir = join(root, "specs");
await mkdir(specDir);
const doc = (id) => `# ${id}\n\n- Document ID: C6-PEG-${id}\n- Version: 1.0.0\n\n## Purpose\nGoverned product specification test.\n`;
const ids = Object.keys(REQUIRED_ARTIFACTS).filter((id) => id !== "REQUIREMENTS_TRACEABILITY_MATRIX");
const rtm = (rows = null, runtimeRef = "feature/runtime") => `schema_version: "1.0"\nproject:\n  id: sample_project\n  repository: example/org\n  branch: main\n  runtime_repository: example/runtime\n  runtime_ref: ${runtimeRef}\nrequirements:\n${(rows || [{
  id: "REQ-001", priority: "MUST", statement: "A test requirement", source: "PRD",
  design_refs: ["TRD"], implementation_phase: 1, verification: "Automated test",
  acceptance_criteria: "The test passes with evidence.", implementation_task: "Implement the test requirement.", status: "DRAFT"
}]).map((x) => `  - id: ${x.id}\n    priority: ${x.priority}\n    statement: "${x.statement}"\n    source: ${x.source}\n    design_refs: [${x.design_refs.join(", ")}]\n    implementation_phase: ${x.implementation_phase}\n    verification: "${x.verification}"\n    acceptance_criteria: "${x.acceptance_criteria}"\n    implementation_task: "${x.implementation_task}"\n    status: ${x.status}\n`).join("")}approval:\n  required: true\n`;
async function seed() {
  for (const id of ids) await writeFile(join(specDir, REQUIRED_ARTIFACTS[id]), doc(id));
  await writeFile(join(specDir, REQUIRED_ARTIFACTS.REQUIREMENTS_TRACEABILITY_MATRIX), rtm());
}
try {
  await seed();
  let result = await validateSpecificationSet({ repo: root, specDir: "specs", projectId: "sample_project", targetRepository: "example/org", targetRef: "main" });
  assert.equal(result.status, "STRUCTURALLY_VALID", JSON.stringify(result.errors));
  assert.equal(result.requirement_count, 1);
  const firstHash = result.specification_set_hash;
  const repeated = await validateSpecificationSet({ repo: root, specDir: "specs", projectId: "sample_project", targetRepository: "example/org", targetRef: "main" });
  assert.equal(repeated.specification_set_hash, firstHash, "identical specification inputs must produce a deterministic hash");
  const pinned = await validateSpecificationSet({ repo: root, specDir: "specs", projectId: "sample_project", targetRepository: "example/org", targetRef: "main", sourceCommit: "a".repeat(40) });
  assert.equal(pinned.manifest.source_commit, "a".repeat(40));
  assert.notEqual(pinned.specification_set_hash, firstHash, "source commit must be included in the specification hash");
  await writeFile(join(specDir, REQUIRED_ARTIFACTS.REQUIREMENTS_TRACEABILITY_MATRIX), rtm(null, "feature/other-runtime"));
  const runtimeChanged = await validateSpecificationSet({ repo: root, specDir: "specs", projectId: "sample_project", targetRepository: "example/org", targetRef: "main" });
  assert.notEqual(runtimeChanged.specification_set_hash, firstHash, "runtime repository/ref must be included in the specification hash");
  await writeFile(join(specDir, REQUIRED_ARTIFACTS.REQUIREMENTS_TRACEABILITY_MATRIX), rtm());
  const wrongProject = await validateSpecificationSet({ repo: root, specDir: "specs", projectId: "different_project" });
  assert.ok(wrongProject.errors.some((x) => x.code === "PROJECT_ID_MISMATCH"));
  const wrongRef = await validateSpecificationSet({ repo: root, specDir: "specs", targetRef: "release" });
  assert.ok(wrongRef.errors.some((x) => x.code === "TARGET_REF_MISMATCH"));

  await writeFile(join(specDir, "PRD.md"), doc("PRD") + "\nChanged content.\n");
  result = await validateSpecificationSet({ repo: root, specDir: "specs" });
  assert.notEqual(result.specification_set_hash, firstHash, "content mutation must change specification hash");

  await rm(join(specDir, "TRD.md"));
  result = await validateSpecificationSet({ repo: root, specDir: "specs" });
  assert.equal(result.status, "BLOCKED");
  assert.ok(result.errors.some((x) => x.code === "MISSING_ARTIFACT" && x.artifact_id === "TRD"));

  await writeFile(join(specDir, "TRD.md"), doc("TRD"));
  await writeFile(join(specDir, REQUIRED_ARTIFACTS.REQUIREMENTS_TRACEABILITY_MATRIX), rtm([
    { id: "REQ-001", priority: "MUST", statement: "One", source: "PRD", design_refs: ["TRD"], implementation_phase: 1, verification: "Test", acceptance_criteria: "Pass", implementation_task: "Build", status: "DRAFT" },
    { id: "REQ-001", priority: "MUST", statement: "Duplicate", source: "PRD", design_refs: ["TRD"], implementation_phase: 1, verification: "Test", acceptance_criteria: "Pass", implementation_task: "Build", status: "DRAFT" }
  ]));
  result = await validateSpecificationSet({ repo: root, specDir: "specs" });
  assert.ok(result.errors.some((x) => x.code === "DUPLICATE_REQUIREMENT_ID"));

  await writeFile(join(specDir, REQUIRED_ARTIFACTS.REQUIREMENTS_TRACEABILITY_MATRIX), "project: [invalid");
  result = await validateSpecificationSet({ repo: root, specDir: "specs" });
  assert.ok(result.errors.some((x) => x.code === "INVALID_RTM_YAML"));
  console.log("C6 Product Engineering validator tests: PASS");
} finally {
  await rm(root, { recursive: true, force: true });
}
