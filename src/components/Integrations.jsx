import { useMemo, useState } from "react";
const integrations = [
  { name: "Stripe", mark: "S", category: "Billing", description: "Payments & subscription billing" },
  { name: "Zuora", mark: "Z", category: "Billing", description: "Subscription lifecycle management" },
  { name: "Chargebee", mark: "C", category: "Billing", description: "Recurring revenue operations" },
  { name: "Snowflake", mark: "❄", category: "Data Warehouses", description: "Usage analytics & warehouse sync" },
  { name: "BigQuery", mark: "▦", category: "Data Warehouses", description: "Cloud-native usage reporting" },
  { name: "Databricks", mark: "D", category: "Data Warehouses", description: "Lakehouse analytics & pipelines" },
  { name: "Auth0", mark: "A", category: "Auth", description: "Identity, access & customer context" },
  { name: "Clerk", mark: "C", category: "Auth", description: "User authentication & sessions" },
  { name: "WorkOS", mark: "W", category: "Auth", description: "Enterprise SSO & directory sync" },
  { name: "AWS Marketplace", mark: "aws", category: "Cloud Marketplaces", description: "Marketplace metering & billing" },
  { name: "Google Cloud", mark: "G", category: "Cloud Marketplaces", description: "Marketplace & cloud services" },
  { name: "Azure Marketplace", mark: "A", category: "Cloud Marketplaces", description: "Enterprise cloud procurement" }
];
const filters = ["All", "Billing", "Data Warehouses", "Auth", "Cloud Marketplaces"];
export default function Integrations() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleIntegrations = useMemo(
    () => integrations.filter((item) => activeFilter === "All" || item.category === activeFilter),
    [activeFilter]
  );
  return (
    <section className="marketing-section" id="integrations">
      <div className="section-container">
        <div className="section-heading scroll-reveal"><span className="section-kicker">FITS YOUR STACK</span>
          <h2>Connect the tools <span>you already trust.</span></h2>
          <p>Bring billing, data, identity, and cloud infrastructure together. Stigg complements your stack instead of asking you to rebuild it.</p>
        </div>
        <div className="integration-filters scroll-reveal" role="group" aria-label="Filter integrations">
          {filters.map((filter) => <button type="button" key={filter} className="integration-filter"
            aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
        </div>
        <div className="integrations-grid">
          {visibleIntegrations.map((integration) => (
            <article className="integration-card" key={integration.name}>
              <span className="integration-mark" aria-hidden="true">{integration.mark}</span>
              <span className="integration-copy"><strong>{integration.name}</strong><small>{integration.description}</small></span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}