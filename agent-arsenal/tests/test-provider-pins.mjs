import assert from "node:assert/strict";
import fs from "node:fs";
import {execFileSync} from "node:child_process";

const script="agent-arsenal/runtime/validate-provider-pins.mjs";
const out=execFileSync(process.execPath,[script],{encoding:"utf8"});
const result=JSON.parse(out);
assert.equal(result.status,"READY");
assert.ok(Array.isArray(result.productionActiveProviders));
assert.ok(result.productionActiveProviders.includes("c6_os"), "C6-Os must be explicitly production-active");
assert.ok(Array.isArray(result.unPinnedProductionProviders));
assert.equal(result.unPinnedProductionProviders.length,0);
console.log("provider pin gate: PASS (only explicitly production-active providers require immutable pins)");

const providersText=fs.readFileSync("agent-arsenal/registry/providers.yaml","utf8");
const capabilitiesText=fs.readFileSync("agent-arsenal/registry/capabilities.yaml","utf8");
const workforceText=fs.readFileSync("agent-arsenal/registry/workforce.yaml","utf8");
const fabricText=fs.readFileSync("agent-arsenal/registry/provider-fabric.yaml","utf8");

assert.ok(providersText.includes("id: ollama_local"));
assert.ok(providersText.includes("production_active: false"));
assert.ok(capabilitiesText.includes("providers: [lobehub, c6_os, ollama_local]"));
assert.ok(workforceText.includes("software_architecture, model_runtime"));
assert.ok(workforceText.includes("id: c6_local_model"));
assert.ok(workforceText.includes("capability: model_runtime"));
assert.ok(fabricText.includes("id: c6_local_model_inference"));
assert.ok(fabricText.includes("provider: ollama_local"));
assert.ok(fabricText.includes("approval: [mission_plan_approval]"));
assert.ok(providersText.includes('pin: "42efcf26965157cfa1a0b2a4482d8a02454fec36"'));
console.log("local Ollama governance binding: PASS (registered, not production-active)");
