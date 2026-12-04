export const ENTERPRISE_DOMAIN_NAME = "Enterprise Management & Backoffice";
export const ENTERPRISE_DOMAIN_ROUTE = "/enterprise-management-backoffice";
export const GOVERNANCE_SYSTEM_ROUTE = "/governance-authority-policy";

/** System directory kept separate from the Finance canonical module tree. */
export const ENTERPRISE_SYSTEMS = [
  {
    id: "finance",
    name: "Finance Accounting Treasury",
    route: "/",
    description: "Existing finance system",
  },
  {
    id: "governance",
    name: "Governance Authority Policy",
    route: GOVERNANCE_SYSTEM_ROUTE,
    description: "Initial system landing page",
  },
] as const;