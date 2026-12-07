import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

import {
  GOVERNANCE_HIERARCHY,
  GOVERNANCE_SOURCE_NODES,
  getGovernanceChildren,
  getGovernanceNodeById,
  getGovernanceNodeByRoute,
  type GovernanceNodeType,
} from "../../src/lib/enterprise/governance-tree.ts";
import { GOVERNANCE_SYSTEM_ROUTE } from "../../src/lib/enterprise/systems.ts";

const canonicalText = readFileSync(new URL("./canonical-tree.txt", import.meta.url), "utf8");
const canonicalLines = canonicalText.trimEnd().split("\n");
const expected = canonicalLines.map((line, index) => {
  const match = /^( *)(\d{2}) (.+?) \[([^;]+); L([2-6])\]$/.exec(line);
  if (!match) throw new Error(`Invalid canonical line ${index + 1}: ${line}`);
  const indent = match[1];
  const number = match[2];
  const name = match[3];
  const type = match[4];
  const level = match[5];
  if (indent === undefined || number === undefined || name === undefined || type === undefined || level === undefined) {
    throw new Error(`Incomplete canonical line ${index + 1}`);
  }
  assert.equal(indent.length % 2, 0, `Indentation must use two-space levels at line ${index + 1}`);
  return {
    depth: indent.length / 2,
    number,
    name,
    type: type as GovernanceNodeType,
    level: Number(level),
    sourceOrder: index + 1,
  };
});

assert.equal(expected.length, 420, "Canonical fixture must contain exactly 420 nodes");
assert.deepEqual(GOVERNANCE_SOURCE_NODES, expected, "Registry source metadata must exactly match the canonical fixture");
assert.equal(GOVERNANCE_HIERARCHY.length, 420, "Registered hierarchy must contain exactly 420 nodes");

const ids = new Set(GOVERNANCE_HIERARCHY.map((node) => node.stableId));
const routes = new Set(GOVERNANCE_HIERARCHY.map((node) => node.route));
assert.equal(ids.size, 420, "Every stable ID must be unique");
assert.equal(routes.size, 420, "Every route must be unique");

const typeByLevel: Record<number, GovernanceNodeType> = {
  2: "EnterpriseSystem",
  3: "EnterpriseModule",
  4: "EnterpriseSubModule",
  5: "EnterpriseLeaf",
  6: "EnterpriseSubLeaf",
};
const ancestry: Array<(typeof GOVERNANCE_HIERARCHY)[number] | undefined> = [];
for (const [index, node] of GOVERNANCE_HIERARCHY.entries()) {
  const source = expected[index];
  assert.ok(source, `Missing source row ${index + 1}`);
  assert.equal(node.sourceOrder, index + 1);
  assert.equal(node.level, node.depth + 2, `Incorrect level at source order ${index + 1}`);
  assert.equal(node.type, typeByLevel[node.level], `Incorrect type at source order ${index + 1}`);
  const parent = node.depth === 0 ? undefined : ancestry[node.depth - 1];
  assert.equal(node.parentId, parent?.stableId ?? null, `Incorrect parent at source order ${index + 1}`);
  assert.equal(node.route, `${GOVERNANCE_SYSTEM_ROUTE}/${node.stableId}`);
  assert.equal(getGovernanceNodeById(node.stableId), node);
  assert.equal(getGovernanceNodeByRoute(node.route), node);
  if (parent) assert.ok(node.route.startsWith(`${parent.route}/`));
  ancestry[node.depth] = node;
  ancestry.length = node.depth + 1;
}

const roots = getGovernanceChildren(null);
assert.equal(roots.length, 1, "Governance must have one canonical root");
assert.equal(roots[0]?.stableId, GOVERNANCE_HIERARCHY[0]?.stableId);
console.log("Governance hierarchy verified: 420 exact nodes, unique IDs/routes, valid levels and parent links.");
