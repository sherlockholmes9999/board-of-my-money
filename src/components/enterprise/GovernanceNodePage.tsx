import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { NodeLink } from "@/components/fat/NodeLink";
import {
  getGovernanceChildren,
  getGovernanceNodeById,
  type GovernanceNode,
} from "@/lib/enterprise/governance-tree";
import {
  ENTERPRISE_DOMAIN_NAME,
  ENTERPRISE_DOMAIN_ROUTE,
  GOVERNANCE_SYSTEM_ROUTE,
} from "@/lib/enterprise/systems";

function getLineage(node: GovernanceNode) {
  const lineage = [node];
  let parentId = node.parentId;
  while (parentId) {
    const parent = getGovernanceNodeById(parentId);
    if (!parent) break;
    lineage.unshift(parent);
    parentId = parent.parentId;
  }
  return lineage;
}

export function GovernanceNodePage({ node }: { node: GovernanceNode }) {
  const lineage = getLineage(node);
  const root = lineage[0];
  const parent = node.parentId ? getGovernanceNodeById(node.parentId) : undefined;
  const children = getGovernanceChildren(node.stableId);
  const isRoot = node.parentId === null;

  return (
    <div>
      <header className="border-b border-border bg-card px-4 py-4 lg:px-6">
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex min-w-0 flex-wrap items-center gap-1 text-xs text-muted-foreground">
            <li>
              <Link to={ENTERPRISE_DOMAIN_ROUTE} className="hover:text-foreground hover:underline">
                {ENTERPRISE_DOMAIN_NAME}
              </Link>
            </li>
            {!isRoot && root ? (
              <li className="flex min-w-0 items-center gap-1">
                <ChevronRight className="size-3 shrink-0" aria-hidden />
                <Link to={GOVERNANCE_SYSTEM_ROUTE} className="truncate hover:text-foreground hover:underline">
                  {root.name}
                </Link>
              </li>
            ) : null}
            {lineage.slice(1, -1).map((ancestor) => (
              <li key={ancestor.stableId} className="flex min-w-0 items-center gap-1">
                <ChevronRight className="size-3 shrink-0" aria-hidden />
                <NodeLink path={ancestor.route} className="truncate hover:text-foreground hover:underline">
                  {ancestor.name}
                </NodeLink>
              </li>
            ))}
            <li className="flex min-w-0 items-center gap-1">
              <ChevronRight className="size-3 shrink-0" aria-hidden />
              <span aria-current="page" className="truncate font-medium text-foreground">
                {node.name}
              </span>
            </li>
          </ol>
        </nav>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
              {node.number} · {node.type} · Level {node.level}
            </p>
            <h1 className="mt-1 text-xl font-semibold">{node.name}</h1>
          </div>
          <p className="num font-mono text-[11px] text-muted-foreground">
            Source {node.sourceOrder} of {" "}
            420
          </p>
        </div>
      </header>

      <div className="grid gap-8 p-4 lg:grid-cols-[minmax(0,1fr)_17rem] lg:p-6">
        <section className="min-w-0" aria-labelledby="governance-children-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3">
            <h2 id="governance-children-heading" className="text-sm font-semibold">
              Child nodes
            </h2>
            <span className="num text-xs text-muted-foreground">{children.length} registered</span>
          </div>
          {children.length > 0 ? (
            <ul className="divide-y divide-border border-y border-border">
              {children.map((child) => (
                <li key={child.stableId}>
                  <NodeLink
                    path={child.route}
                    className="flex min-h-12 items-center gap-3 px-2 py-2 hover:bg-muted/50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  >
                    <span className="num w-7 shrink-0 font-mono text-xs text-muted-foreground">{child.number}</span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">{child.name}</span>
                    <span className="hidden shrink-0 text-[11px] text-muted-foreground sm:inline">{child.type}</span>
                    <ChevronRight className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                  </NodeLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="border-y border-border py-4 text-sm text-muted-foreground">
              No child nodes are registered at this level.
            </p>
          )}
        </section>

        <aside aria-labelledby="governance-node-details-heading" className="border-t border-border pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
          <h2 id="governance-node-details-heading" className="text-sm font-semibold">
            Node details
          </h2>
          <dl className="mt-3 space-y-3 text-xs">
            <div>
              <dt className="text-muted-foreground">Node number</dt>
              <dd className="num mt-0.5 font-mono">{node.number}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Node type</dt>
              <dd className="mt-0.5">{node.type}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Hierarchy level</dt>
              <dd className="num mt-0.5">Level {node.level}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Source order</dt>
              <dd className="num mt-0.5">{node.sourceOrder} of 420</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Parent node</dt>
              <dd className="mt-0.5">
                {parent ? (
                  <NodeLink path={parent.route} className="text-primary hover:underline">
                    {parent.name}
                  </NodeLink>
                ) : (
                  <Link to={ENTERPRISE_DOMAIN_ROUTE} className="text-primary hover:underline">
                    {ENTERPRISE_DOMAIN_NAME}
                  </Link>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Canonical route</dt>
              <dd className="mt-0.5 break-all font-mono text-[10px]">{node.route}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  );
}