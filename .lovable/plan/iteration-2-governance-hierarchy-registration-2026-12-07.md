# Iteration 2 — Governance hierarchy registration

Register the supplied Governance Authority Policy hierarchy as a separate canonical data tree while preserving Finance navigation, routes, data, and behavior.

## Work
- Convert all 420 supplied entries into a centralized hierarchy registry, preserving source order, node numbers, exact names, types, levels, and parent-child links.
- Derive stable identifiers and unique routes from each node's canonical metadata and ancestry.
- Add integrity checks for the exact node count, unique IDs/routes, valid levels/types, parent references, and source ordering.
- Update the implementation ledger and roadmap only after the registry passes verification.

## Acceptance
- Exactly 420 unique nodes match the supplied hierarchy; no missing, extra, renamed, merged, or reordered nodes.
- Every node has its required metadata, stable identifier, parent identifier, route, and source order.
- Automated integrity checks pass; Finance routes and behavior remain unchanged.

## Technical details
- Keep the registry separate from `src/lib/fat/tree.ts` and the Finance tree.
- Do not add Governance navigation or page layouts in this iteration; those are Iteration 3.
