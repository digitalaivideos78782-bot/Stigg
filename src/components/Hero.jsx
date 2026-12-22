import TerminalCopy from "./TerminalCopy.jsx";
const metrics = [
  ["p99 < 10ms", "Entitlement Checks"],
  ["1M+ events/sec", "Ingestion Rate"],
  ["99.99%", "Uptime SLA"],
  ["Cloud / BYOC", "Flexible Deployment"]
];
function TrustedLogos() {
  return (
    <div className="hero-trusted">
      <p className="hero-trusted-eyebrow">TRUSTED BY ENGINEERING TEAMS OPERATING AT SCALE</p>
      <div className="hero-logo-grid">
        <div className="hero-logo" aria-label="Miro"><svg viewBox="0 0 112 32" role="img" aria-label="Miro"><text x="1" y="25" fontFamily="Arial,sans-serif" fontSize="27" fontWeight="750" letterSpacing="-1.8">miro</text></svg></div>
        <div className="hero-logo" aria-label="Webflow"><svg viewBox="0 0 130 32" role="img" aria-label="Webflow"><path d="M2 8h11l4 10 4-10h10l-9 18H21l-5-10-5 10H8L2 8Z" /><text x="33" y="25" fontFamily="Arial,sans-serif" fontSize="23" fontWeight="700" letterSpacing="-1.3">webflow</text></svg></div>
        <div className="hero-logo hero-logo-pagerduty" aria-label="PagerDuty"><svg viewBox="0 0 158 32" role="img" aria-label="PagerDuty"><path d="M5 8a8 8 0 0 1 16 0v3a8 8 0 0 1-16 0V8Zm3 0v3a5 5 0 0 0 10 0V8a5 5 0 0 0-10 0Z" /><circle cx="13" cy="25" r="2" /><text x="28" y="23" fontFamily="Arial,sans-serif" fontSize="19" fontWeight="700" letterSpacing="-.7">PagerDuty</text></svg></div>
        <div className="hero-logo" aria-label="Upwork"><svg viewBox="0 0 116 32" role="img" aria-label="Upwork"><path d="M4 8h5v10c0 3 1 4 4 4s4-2 4-5V8h5v10c0 7-4 9-9 9s-9-3-9-9V8Z" /><path d="M25 8h5v2c1-2 3-3 6-3 5 0 9 4 9 10s-4 10-9 10c-2 0-4-1-6-3v7h-5V8Zm10 14c3 0 5-2 5-5s-2-5-5-5-5 2-5 5 2 5 5 5Z" /><text x="48" y="25" fontFamily="Arial,sans-serif" fontSize="22" fontWeight="700" letterSpacing="-1.1">upwork</text></svg></div>
        <div className="hero-logo hero-logo-productboard" aria-label="Productboard"><svg viewBox="0 0 166 32" role="img" aria-label="Productboard"><path d="M4 5h16a7 7 0 0 1 0 14h-8v8H4V5Zm8 6v4h7a2 2 0 0 0 0-4h-7Z" /><text x="28" y="24" fontFamily="Arial,sans-serif" fontSize="18" fontWeight="700" letterSpacing="-.65">productboard</text></svg></div>
        <div className="hero-logo hero-logo-qlik" aria-label="Qlik"><svg viewBox="0 0 90 32" role="img" aria-label="Qlik"><path d="M3 16a13 13 0 1 1 26 0 13 13 0 0 1-26 0Zm5 0a8 8 0 1 0 16 0 8 8 0 0 0-16 0Z" /><path d="m23 23 8 7h-7l-6-6" /><text x="37" y="24" fontFamily="Arial,sans-serif" fontSize="23" fontWeight="700" letterSpacing="-1.2">Qlik</text></svg></div>
      </div>
    </div>
  );
}
export default function Hero() {
  return (
    <section className="hero-section" id="top">
      <div className="hero-container">
        <a className="hero-announcement" href="#product"><span className="hero-announcement-tag">NEW</span>
          <span className="hero-announcement-text">Spread AI Gateway — Margin on auto-pilot <span className="hero-announcement-arrow" aria-hidden="true">→</span></span>
        </a>
        <h1 className="hero-heading">Every AI request is a spend decision.<span className="hero-heading-gradient"> Make it in milliseconds.</span></h1>
        <p className="hero-subheadline">The usage runtime that decides what every customer, user, and agent is allowed to do. Credits, entitlements, metering, and governance in a single enforcement layer.</p>
        <div className="hero-cta-row"><TerminalCopy />
          <a className="hero-button hero-button-primary" href="#final-cta">Book Walkthrough
            <svg className="hero-button-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
          </a>
          <a className="hero-button hero-button-secondary" href="#developers">Read Docs</a>
        </div>
        <div className="hero-metrics" aria-label="Platform performance metrics">
          {metrics.map(([value, label]) => <div className="hero-metric" key={label}><span className="hero-metric-value">{value}</span><span className="hero-metric-label">{label}</span></div>)}
        </div>
        <TrustedLogos />
      </div>
    </section>
  );
}