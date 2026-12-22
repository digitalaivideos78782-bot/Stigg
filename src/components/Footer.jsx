const columns = [
  { title: "Product", links: [
    ["Entitlements", "https://www.stigg.io/product/entitlements"], ["AI Credits", "https://www.stigg.io/product/credits"],
    ["Metering / BYOC", "https://www.stigg.io/product/metering"], ["Agent Spend Control", "https://www.stigg.io/product/usage-based-billing"],
    ["AI Gateway", "https://www.stigg.io/product"]
  ]},
  { title: "Developers", links: [
    ["Documentation", "https://docs.stigg.io/"], ["Changelog", "https://www.stigg.io/changelog"],
    ["Trust Center", "https://trust.stigg.io/"], ["API Reference", "https://docs.stigg.io/api"],
    ["Status", "https://status.stigg.io/"]
  ]},
  { title: "Integrations", links: [
    ["Stripe", "https://www.stigg.io/integrations/stripe"], ["Zuora", "https://www.stigg.io/integrations/zuora"],
    ["Snowflake", "https://www.stigg.io/integrations/snowflake"], ["AWS Marketplace", "https://www.stigg.io/integrations/aws-marketplace"],
    ["All Integrations", "https://www.stigg.io/integrations"]
  ]},
  { title: "Resources", links: [
    ["Blog", "https://www.stigg.io/blog"], ["Customers", "https://www.stigg.io/customers"],
    ["Pricing", "https://www.stigg.io/pricing"], ["Terms of Use", "https://www.stigg.io/terms"],
    ["Privacy Policy", "https://www.stigg.io/privacy"]
  ]}
];
function LogoMark() {
  return (
    <svg viewBox="0 0 34 34" role="img" aria-label="Stigg" className="footer-logo-mark">
      <defs><linearGradient id="footer-logo-gradient" x1="2" y1="2" x2="31" y2="32" gradientUnits="userSpaceOnUse"><stop stopColor="#a78bfa" /><stop offset="1" stopColor="#3b82f6" /></linearGradient></defs>
      <path d="M17 2.8 30.1 10v14L17 31.2 3.9 24V10L17 2.8Z" fill="none" stroke="url(#footer-logo-gradient)" strokeWidth="2.2" />
      <path d="M21.9 11.2c-1.1-1-2.7-1.5-4.8-1.5-3.6 0-5.9 1.8-5.9 4.5 0 2.5 1.8 3.5 5.5 4.2 2.3.4 3.2.8 3.2 1.8 0 1.1-1.1 1.7-2.9 1.7-2 0-3.7-.7-5.1-2l-2.1 2.5c1.8 1.7 4.3 2.6 7.1 2.6 3.9 0 6.4-1.8 6.4-4.9 0-2.6-1.8-3.7-5.5-4.4-2.4-.5-3.3-.8-3.3-1.7 0-.8.9-1.4 2.5-1.4 1.5 0 2.8.5 4 1.4l1.9-2.8Z" fill="url(#footer-logo-gradient)" />
    </svg>
  );
}
export default function Footer() {
  return (
    <footer className="footer-shell" id="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="footer-logo" href="#top" aria-label="Stigg home"><LogoMark /><span>stigg</span></a>
            <p className="footer-tagline">The AI usage runtime for teams that ship.</p>
            <div className="footer-status" role="status"><span className="footer-status-dot" /><span>All systems normal</span></div>
          </div>
          {columns.map((column) => (
            <nav className="footer-link-column" aria-label={column.title} key={column.title}>
              <h3>{column.title}</h3>
              {column.links.map(([label, href]) => <a href={href} key={label} target="_blank" rel="noopener noreferrer">{label}</a>)}
            </nav>
          ))}
          <nav className="footer-link-column footer-legal" aria-label="Legal">
            <h3>Legal</h3>
            <a href="https://www.stigg.io/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
            <a href="https://www.stigg.io/terms" target="_blank" rel="noopener noreferrer">Terms of Use</a>
            <a href="https://trust.stigg.io/" target="_blank" rel="noopener noreferrer">Security</a>
          </nav>
        </div>
        <div className="footer-bottom">
          <p className="footer-copyright">© 2026 Stigg. All rights reserved.</p>
          <div className="footer-compliance" aria-label="Compliance certifications">
            <span className="footer-compliance-badge"><svg viewBox="0 0 18 18" aria-hidden="true"><path d="M9 1.8 14.8 4v4.2c0 3.7-2.4 6.2-5.8 8-3.4-1.8-5.8-4.3-5.8-8V4L9 1.8Z" /><path d="m6.2 8.8 1.8 1.8 3.8-4" /></svg>SOC 2 TYPE II</span>
            <span className="footer-compliance-divider" aria-hidden="true" />
            <span className="footer-compliance-badge"><svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="6.7" /><path d="m5.8 9 2.1 2.1 4.4-4.5" /></svg>ISO 9001:2015</span>
          </div>
        </div>
      </div>
    </footer>
  );
}