import { createFileRoute, Link } from "@tanstack/react-router";
import { Landmark, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ENTERPRISE_DOMAIN_NAME, ENTERPRISE_SYSTEMS } from "@/lib/enterprise/systems";

export const Route = createFileRoute("/enterprise-management-backoffice")({
  head: () => ({
    meta: [
      { title: `${ENTERPRISE_DOMAIN_NAME} — Enterprise Systems` },
      { name: "description", content: "Enterprise systems directory for Finance Accounting Treasury and Governance Authority Policy." },
      { property: "og:title", content: `${ENTERPRISE_DOMAIN_NAME} — Enterprise Systems` },
      { property: "og:description", content: "Open the Finance Accounting Treasury or Governance Authority Policy system." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: EnterpriseDirectoryPage,
});

function EnterpriseDirectoryPage() {
  return (
    <div>
      <header className="border-b border-border bg-card px-4 py-4 lg:px-6">
        <p className="text-xs text-muted-foreground">Enterprise systems</p>
        <h1 className="mt-1 text-xl font-semibold">{ENTERPRISE_DOMAIN_NAME}</h1>
      </header>
      <section className="p-4 lg:p-6">
        <div className="grid max-w-5xl gap-3 md:grid-cols-2">
          {ENTERPRISE_SYSTEMS.map((system) => {
            const Icon = system.id === "finance" ? Landmark : ShieldCheck;
            return (
              <article key={system.id} className="flex min-h-40 flex-col justify-between gap-5 rounded-sm border border-border bg-card p-4">
                <div className="flex items-start gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-sm bg-secondary text-secondary-foreground">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-base font-semibold leading-5">{system.name}</h2>
                    <p className="mt-1 text-sm text-muted-foreground">{system.description}</p>
                  </div>
                </div>
                <Button asChild size="sm" variant="outline" className="w-fit">
                  <Link to={system.route}>Open system</Link>
                </Button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}