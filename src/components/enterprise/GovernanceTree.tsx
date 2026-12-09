import { useEffect, useMemo, useState } from "react";
import { ChevronRight, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { NodeLink } from "@/components/fat/NodeLink";
import {
  GOVERNANCE_HIERARCHY,
  getGovernanceNodeById,
  getGovernanceNodeByRoute,
  type GovernanceNode,
} from "@/lib/enterprise/governance-tree";
import { cn } from "@/lib/utils";

type GovernanceBranch = {
  node: GovernanceNode;
  children: GovernanceBranch[];
};

function buildGovernanceTree() {
  const roots: GovernanceBranch[] = [];
  const branches = new Map<string, GovernanceBranch>();

  for (const node of GOVERNANCE_HIERARCHY) {
    const branch: GovernanceBranch = { node, children: [] };
    branches.set(node.stableId, branch);
    if (node.parentId === null) {
      roots.push(branch);
      continue;
    }
    branches.get(node.parentId)?.children.push(branch);
  }

  return roots;
}

const GOVERNANCE_TREE = buildGovernanceTree();

function findVisibleNodes(query: string) {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return null;

  const visible = new Set<string>();
  for (const node of GOVERNANCE_HIERARCHY) {
    if (!node.name.toLocaleLowerCase().includes(normalized) && !node.number.includes(normalized)) continue;
    let current: GovernanceNode | undefined = node;
    while (current) {
      visible.add(current.stableId);
      current = current.parentId ? getGovernanceNodeById(current.parentId) : undefined;
    }
  }
  return visible;
}

function GovernanceBranchItems({
  branches,
  expanded,
  onToggle,
  activeRoute,
  visible,
  onNavigate,
  depth = 0,
}: {
  branches: GovernanceBranch[];
  expanded: Set<string>;
  onToggle: (stableId: string) => void;
  activeRoute: string;
  visible: Set<string> | null;
  onNavigate: () => void;
  depth?: number;
}) {
  return (
    <ul role={depth === 0 ? "tree" : "group"} className="space-y-px">
      {branches
        .filter(({ node }) => !visible || visible.has(node.stableId))
        .map(({ node, children }) => {
          const hasChildren = children.length > 0;
          const open = expanded.has(node.stableId) || visible !== null;
          const active = activeRoute === node.route;
          const inPath = activeRoute.startsWith(`${node.route}/`);

          return (
            <li key={node.stableId} role="treeitem" aria-expanded={hasChildren ? open : undefined} aria-selected={active}>
              <div
                className={cn(
                  "group flex items-center gap-1 rounded-sm pr-1 text-xs",
                  active
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : inPath
                      ? "text-foreground"
                      : "text-sidebar-foreground/85 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                )}
                style={{ paddingLeft: 4 + depth * 12 }}
              >
                {hasChildren ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-5 shrink-0 rounded-sm p-0"
                    onClick={() => onToggle(node.stableId)}
                    aria-label={`${open ? "Collapse" : "Expand"} ${node.name}`}
                    title={`${open ? "Collapse" : "Expand"} ${node.name}`}
                  >
                    <ChevronRight className={cn("size-3 transition-transform", open && "rotate-90")} aria-hidden />
                  </Button>
                ) : (
                  <span className="size-5 shrink-0" aria-hidden />
                )}
                <NodeLink
                  path={node.route}
                  onClick={onNavigate}
                  className={cn(
                    "flex min-h-7 min-w-0 flex-1 items-center gap-1.5 rounded-sm py-1 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none",
                    node.depth === 1 && "font-semibold",
                  )}
                >
                  <span className="num shrink-0 font-mono text-[10px] opacity-70">{node.number}</span>
                  <span className="min-w-0 flex-1 truncate">{node.name}</span>
                </NodeLink>
              </div>
              {hasChildren && open ? (
                <GovernanceBranchItems
                  branches={children}
                  expanded={expanded}
                  onToggle={onToggle}
                  activeRoute={activeRoute}
                  visible={visible}
                  onNavigate={onNavigate}
                  depth={depth + 1}
                />
              ) : null}
            </li>
          );
        })}
    </ul>
  );
}

export function GovernanceTree({ activePath, onNavigate }: { activePath: string; onNavigate: () => void }) {
  const activeNode = getGovernanceNodeByRoute(activePath);
  const rootId = GOVERNANCE_HIERARCHY[0]?.stableId;
  const [expanded, setExpanded] = useState<Set<string>>(() => new Set(rootId ? [rootId] : []));
  const [query, setQuery] = useState("");
  const visible = useMemo(() => findVisibleNodes(query), [query]);

  useEffect(() => {
    if (!activeNode) return;
    setExpanded((previous) => {
      const next = new Set(previous);
      let parentId = activeNode.parentId;
      while (parentId) {
        next.add(parentId);
        parentId = getGovernanceNodeById(parentId)?.parentId ?? null;
      }
      return next;
    });
  }, [activeNode]);

  const toggle = (stableId: string) =>
    setExpanded((previous) => {
      const next = new Set(previous);
      if (next.has(stableId)) next.delete(stableId);
      else next.add(stableId);
      return next;
    });

  return (
    <>
      <div className="border-b border-sidebar-border p-2">
        <p className="px-2 pb-1 text-[10px] font-semibold tracking-wide text-muted-foreground uppercase">Governance hierarchy</p>
        <label className="relative block">
          <span className="sr-only">Search Governance hierarchy</span>
          <Search className="pointer-events-none absolute top-1/2 left-2 size-3.5 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search Governance nodes"
            className="h-7 w-full rounded-sm border border-input bg-background pr-2 pl-7 text-xs focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          />
        </label>
      </div>
      <div className="scroll-slim flex-1 overflow-y-auto p-2">
        {visible?.size === 0 ? (
          <p className="px-2 py-3 text-xs text-muted-foreground">No matching Governance nodes.</p>
        ) : (
          <nav aria-label="Governance hierarchy">
            <GovernanceBranchItems
              branches={GOVERNANCE_TREE}
              expanded={expanded}
              onToggle={toggle}
              activeRoute={activePath}
              visible={visible}
              onNavigate={onNavigate}
            />
          </nav>
        )}
      </div>
      <div className="border-t border-sidebar-border px-3 py-2 text-[11px] text-muted-foreground">
        Governance system · {GOVERNANCE_HIERARCHY.length} canonical nodes
      </div>
    </>
  );
}