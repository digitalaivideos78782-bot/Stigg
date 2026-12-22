import TerminalCopy from "./TerminalCopy.jsx";

const metrics = [
  ["p99 < 10ms", "Entitlement Checks"],
  ["1M+ events/sec", "Ingestion Rate"],
  ["1M+ entities", "Per Root"],
  ["BYOC NEW", "Your VPC, Fully Metered"]
];

export default function Hero() {
  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <div className="hero-container">
        <a className="hero-announcement" href="#product">
          <span className="hero-announcement-tag">NEW</span>
          <span className="hero-announcement-text">
            Spread AI Gateway — Margin on auto-pilot <span className="hero-announcement-arrow" aria-hidden="true">→</span>
          </span>
        </a>
        <h1 className="hero-heading" id="hero-title">
          Every AI request is a spend decision.<span className="hero-heading-gradient"> Make it in milliseconds.</span>
        </h1>
        <p className="hero-subheadline">
          The usage runtime that decides what every customer, user, and agent is allowed to do. Credits, entitlements, metering, and governance in a single enforcement layer.
        </p>
        <div className="hero-cta-row">
          <TerminalCopy />
          <a className="hero-button hero-button-primary" href="https://www.stigg.io/contact">
            Talk to a Human
            <svg className="hero-button-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>
        <div className="hero-metrics" aria-label="Platform performance metrics">
          {metrics.map(([value, label]) => (
            <div className="hero-metric" key={label}>
              <span className="hero-metric-value">{value}</span>
              <span className="hero-metric-label">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
