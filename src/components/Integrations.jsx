import { useMemo, useState } from "react";

const integrations = [
  { name: "Stripe", mark: "S", category: "Billing", detail: "Payments & subscriptions", tone: "stripe" },
  { name: "Zuora", mark: "Z", category: "Billing", detail: "Subscription management", tone: "zuora" },
  { name: "Chargebee", mark: "C", category: "Billing", detail: "Recurring revenue operations", tone: "chargebee" },
  { name: "Metronome", mark: "M", category: "Billing", detail: "Usage-based billing", tone: "metronome" },
  { name: "Orb", mark: "O", category: "Billing", detail: "Usage metering & pricing", tone: "orb" },
  { name: "Snowflake", mark: "S", category: "Data Warehouses", detail: "Warehouse sync & analytics", tone: "snowflake" },
  { name: "BigQuery", mark: "B", category: "Data Warehouses", detail: "Cloud-native reporting", tone: "bigquery" },
  { name: "Databricks", mark: "D", category: "Data Warehouses", detail: "Lakehouse analytics", tone: "databricks" },
  { name: "Auth0", mark: "A", category: "Auth & CRM", detail: "Identity & access context", tone: "auth0" },
  { name: "OpenFGA", mark: "F", category: "Auth & CRM", detail: "Fine-grained authorization", tone: "openfga" },
  { name: "HubSpot", mark: "H", category: "Auth & CRM", detail: "Customer lifecycle data", tone: "hubspot" },
  { name: "Salesforce", mark: "S", category: "Auth & CRM", detail: "CRM & customer records", tone: "salesforce" },
  { name: "AWS", mark: "a", category: "Cloud Marketplaces", detail: "AWS Marketplace", tone: "aws" },
  { name: "GCP", mark: "G", category: "Cloud Marketplaces", detail: "Google Cloud Marketplace", tone: "gcp" },
  { name: "Azure", mark: "A", category: "Cloud Marketplaces", detail: "Azure Marketplace", tone: "azure" }
];
const filters = ["All", "Billing", "Data Warehouses", "Auth & CRM", "Cloud Marketplaces"];

function IntegrationMark({ mark, tone }) {
  return <span className={"integration-mark integration-mark-" + tone} aria-hidden="true">
    <svg viewBox="0 0 40 40" fill="none" role="presentation">
      <rect x="1" y="1" width="38" height="38" rx="11" stroke="currentColor" strokeOpacity=".22" />
      <text x="20" y="26" textAnchor="middle" fill="currentColor" fontSize={mark.length > 1 ? "12" : "20"} fontWeight="750" fontFamily="Arial, sans-serif">{mark}</text>
    </svg>
  </span>;
}

export default function Integrations() {
  const [activeFilter, setActiveFilter] = useState("All");
  const visibleIntegrations = useMemo(() => integrations.filter((item) =>
    activeFilter === "All" || item.category === activeFilter), [activeFilter]);

  return (
    <section className="marketing-section integrations-section" id="integrations" aria-labelledby="integrations-title">
      <div className="section-container">
        <div className="section-heading scroll-reveal">
          <span className="section-kicker">FITS YOUR STACK</span>
          <h2 id="integrations-title">Stigg works with your <span>existing billing stack</span></h2>
          <p>Augment, don't replace. Bi-directional sync with zero migration required.</p>
        </div>
        <div className="integration-filters scroll-reveal" role="group" aria-label="Filter integrations">
          {filters.map((filter) => <button type="button" key={filter}
            className={"integration-filter" + (activeFilter === filter ? " active" : "")}
            aria-pressed={activeFilter === filter} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
        </div>
        <div className="integrations-grid" aria-live="polite">
          {visibleIntegrations.map((integration) => (
            <article className="integration-card" key={integration.name}>
              <IntegrationMark mark={integration.mark} tone={integration.tone} />
              <span className="integration-copy"><strong>{integration.name}</strong><small>{integration.detail}</small></span>
              <span className="integration-card-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
        <article className="integration-testimonial scroll-reveal">
          <span className="testimonial-mark" aria-hidden="true">“</span>
          <div><span className="section-kicker">CUSTOMER STORY · WEBFLOW</span>
            <blockquote>We're not the bottleneck anymore. We're the ones enabling pricing to move faster.</blockquote>
            <p><strong>Utkarsh Sengar</strong><span>CTO, Webflow</span></p>
          </div>
          <span className="testimonial-brand">Webflow</span>
        </article>
      </div>
    </section>
  );
}
