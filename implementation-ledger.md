# Implementation ledger

## Iteration 0 — Baseline audit and protection

- **Status:** Complete; audited in the previous session on 2026-12-04.
- **Credit budget:** Not specified in the conversation; prior estimate was 2–3 credits. Actual consumption is not visible.
- **Scope:** Document existing Finance routes, navigation, Financial Master Data, persistence, risks, and the safest integration approach.
- **Files changed:** None.
- **Verification:** Prior saved report covered 20 FMD pages, six area routes, and seven guardrails. The audit found the Finance Map had no page-level horizontal overflow at phone, tablet, or desktop widths; the FMD dashboard overflowed at phone and desktop widths and was left unchanged.
- **Next:** Iteration 1 — parent domain integration.

## Iteration 1 — Parent domain integration

- **Status:** Complete.
- **Completion date:** 2026-12-06.
- **Credit budgets supplied:** 3 credits for the initial integration session; 5 credits for this completion and verification session.
- **Estimated consumption:** 1–2 credits for the initial integration; about 1 credit for the sidebar separation and regression checks. Estimates only.
- **Actual consumption and remaining credits:** Not visible.
- **Scope:** Add Enterprise Management & Backoffice as the parent, preserve Finance routes and internal hierarchy, and add Governance Authority Policy as a sibling with an initial landing page. Keep Finance-only navigation and search on Finance pages, not on the parent or Governance pages.
- **Files changed:** `src/lib/enterprise/systems.ts`; `src/routes/enterprise-management-backoffice.tsx`; `src/routes/governance-authority-policy.tsx`; `src/components/fat/AppShell.tsx`; `src/routes/index.tsx`; `src/routes/map.tsx`; `src/routes/$.tsx`; `AGENTS.md`; `roadmap.md`; `implementation-ledger.md`.
- **Verification:** Build OK. Isolated Playwright check passed for the parent page, Governance landing, Finance home, and `/map`; Finance navigation/search were absent on the parent and Governance pages and preserved on Finance pages, Governance showed its active state, and there were no browser page errors. The full FMD acceptance suite had also passed after the initial integration.
- **Next:** Iteration 2 — register the canonical Governance hierarchy in a separately authorized session.

## Iteration 2 — Governance hierarchy registration

- **Status:** Complete.
- **Completion date:** 2026-12-08.
- **Credit budget supplied:** 5 credits for this iteration; actual consumption is not visible.
- **Estimated consumption:** 2–3 credits. Estimate only.
- **Scope:** Register the exact 420-node Governance Authority Policy hierarchy in a dedicated tree, with stable IDs, unique routes, source order, node metadata, and parent links; keep Finance data and behavior unchanged.
- **Files changed:** `src/lib/enterprise/governance-tree.ts`; `scripts/governance_hierarchy/canonical-tree.txt`; `scripts/governance_hierarchy/validate.ts`; `AGENTS.md`; `roadmap.md`; `implementation-ledger.md`.
- **Verification:** Compared all 420 fixture rows byte-for-byte by line and order with the hierarchy in the supplied implementation brief. The validator passed for exact node count, unique IDs and routes, valid type/level mapping, source order, parent links, lookup indexes, and the single Governance root. Type counts matched the brief: 1 EnterpriseSystem, 5 EnterpriseModules, 27 EnterpriseSubModules, 96 EnterpriseLeaves, and 291 EnterpriseSubLeaves. No Governance navigation or page layouts were added; Finance files were not changed in this iteration.
- **Next:** Iteration 3 — Governance navigation and page shell.