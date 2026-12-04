import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ShieldCheck } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ENTERPRISE_DOMAIN_NAME } from "@/lib/enterprise/systems";

const SYSTEM_NAME = "Governance Authority Policy";

export const Route = createFileRoute("/governance-authority-policy")({
  head: () => ({
    meta: [
      { title: `${SYSTEM_NAME} — Enterprise System` },
      { name: "description", content: "Governance Authority Policy system landing page within Enterprise Management & Backoffice." },
      { property: "og:title", content: `${SYSTEM_NAME} — Enterprise System` },
      { property: "og:description", content: "Governance Authority Policy within Enterprise Management & Backoffice." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GovernanceLandingPage,
});

function GovernanceLandingPage() {
  return (
    <div>
      <header className="border-b border-border bg-card px-4 py-4 lg:px-6">
        <p className="text-xs text-muted-foreground">{ENTERPRISE_DOMAIN_NAME}</p>
        <div className="mt-1 flex items-center gap-2">
          <ShieldCheck className="size-5 text-muted-foreground" aria-hidden />
          <h1 className="text-xl font-semibold">{SYSTEM_NAME}</h1>
        </div>
      </header>
      <section className="p-4 lg:p-6">
        <div className="max-w-3xl border-l-2 border-primary pl-4">
          <p className="text-sm font-semibold">System landing page</p>
          <p className="mt-1 text-sm text-muted-foreground">The Governance Authority Policy hierarchy will be added in staged iterations.</p>
          <Button asChild size="sm" variant="outline" className="mt-4">
            <Link to="/enterprise-management-backoffice">
              <ArrowLeft aria-hidden />
              All enterprise systems
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}