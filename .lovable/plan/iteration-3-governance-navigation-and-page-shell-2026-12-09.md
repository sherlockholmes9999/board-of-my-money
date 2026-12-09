# Iteration 3 — Governance navigation and page shell

## Scope
- Add an expandable Governance-only sidebar tree with search and active-node highlighting, derived exclusively from the canonical Governance registry.
- Give all 420 nodes navigable pages with Governance breadcrumbs, node details, and child links; preserve the existing Governance landing page as the branch entry.
- Keep Finance navigation, pages, routes, data, and behavior unchanged.

## Approach
- Add focused enterprise UI for the Governance tree and node page shell.
- Extend the existing catch-all route to resolve canonical Governance node paths and page metadata before its existing Finance behavior.
- Update the shared sidebar to show the Governance tree only within Governance, retaining its current Finance tree behavior.
- Record the separation rule in `AGENTS.md` and update the roadmap and implementation ledger only after validation.

## Verification
- Run the canonical hierarchy validator.
- Check Governance search, breadcrumbs, active states, child navigation, and representative routes at different depths in an isolated browser session.
- Confirm Finance home, map, and a Financial Master Data page still render with their existing navigation; review the preview build/runtime logs.
