const columns = [
  { title: "Product", links: [["Runtime", "#product"], ["AI Credits", "#product"], ["Entitlements", "#product"], ["Metering", "#product"], ["Governance", "#product"]] },
  { title: "Developers", links: [["Documentation", "https://docs.stigg.io/"], ["API Reference", "https://docs.stigg.io/api"], ["Changelog", "https://www.stigg.io/changelog"], ["Trust Center", "https://trust.stigg.io/"], ["System Status", "https://status.stigg.io/"]] },
  { title: "Integrations", links: [["Billing", "#integrations"], ["Data Warehouses", "#integrations"], ["Auth & CRM", "#integrations"], ["Cloud Marketplaces", "#integrations"], ["Deployment", "#deployment"]] },
  { title: "Resources", links: [["Blog", "https://www.stigg.io/blog"], ["Customers", "https://www.stigg.io/customers"], ["Pricing", "#deployment"], ["Privacy Policy", "https://www.stigg.io/privacy"], ["Terms of Use", "https://www.stigg.io/terms"]] }
];

function LogoMark() {
  return <svg viewBox="0 0 34 34" role="img" aria-label="Stigg" className="footer-logo-mark">
    <defs><linearGradient id="footer-logo-gradient" x1="2" y1="2" x2="31" y2="32" gradientUnits="userSpaceOnUse"><stop stopColor="#a78bfa" /><stop offset="1" stopColor="#3b82f6" /></linearGradient></defs>
    <path d="M17 2.8 30.1 10v14L17 31.2 3.9 24V10L17 2.8Z" fill="none" stroke="url(#footer-logo-gradient)" strokeWidth="2.2" />
    <path d="M21.9 11.2c-1.1-1-2.7-1.5-4.8-1.5-3.6 0-5.9 1.8-5.9 4.5 0 2.5 1.8 3.5 5.5 4.2 2.3.4 3.2.8 3.2 1.8 0 1.1-1.1 1.7-2.9 1.7-2 0-3.7-.7-5.1-2l-2.1 2.5c1.8 1.7 4.3 2.6 7.1 2.6 3.9 0 6.4-1.8 6.4-4.9 0-2.6-1.8-3.7-5.5-4.4-2.4-.5-3.3-.8-3.3-1.7 0-.8.9-1.4 2.5-1.4 1.5 0 2.8.5 4 1.4l1.9-2.8Z" fill="url(#footer-logo-gradient)" />
  </svg>;
}

function Certification({ type, label }) {
  return <span className="footer-compliance-badge">
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {type === "shield" ? <><path d="M10 1.8 16.3 4v4.6c0 4-2.6 6.7-6.3 9.4-3.7-2.7-6.3-5.4-6.3-9.4V4L10 1.8Z" /><path d="m6.8 9.6 2.1 2.1 4.4-4.5" /></> : <><circle cx="10" cy="10" r="7.2" /><path d="m6.7 10 2.2 2.2 4.5-4.6" /></>}
    </svg>{label}
  </span>;
}

export default function Footer() {
  return <footer className="footer-shell" id="footer">
    <div className="footer-inner">
      <div className="footer-grid">
        <div className="footer-brand">
          <a className="footer-logo" href="#top" aria-label="Stigg home"><LogoMark /><span>stigg</span></a>
          <p className="footer-tagline">The AI usage runtime for teams that ship.</p>
          <div className="footer-status" role="status"><span className="footer-status-dot" /><span>All systems normal</span></div>
        </div>
        {columns.map((column) => <nav className="footer-link-column" aria-label={column.title} key={column.title}>
          <h3>{column.title}</h3>
          {column.links.map(([label, href]) => <a href={href} key={label} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>{label}</a>)}
        </nav>)}
      </div>
      <div className="footer-bottom">
        <p className="footer-copyright">© 2026 Stigg. All rights reserved.</p>
        <div className="footer-compliance" aria-label="Compliance certifications">
          <Certification type="shield" label="SOC 2 TYPE II" />
          <span className="footer-compliance-divider" aria-hidden="true" />
          <Certification type="check" label="ISO 9001:2015" />
        </div>
      </div>
    </div>
  </footer>;
}
