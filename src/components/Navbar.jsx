import { useEffect, useState } from "react";

const links = [
  { label: "Product", href: "#product" },
  { label: "Developers", href: "#developers" },
  { label: "Integrations", href: "#integrations" },
  { label: "Deployment", href: "#deployment" },
  { label: "Pricing", href: "#pricing" }
];

function BrandMark() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="stigg-brand-gradient" x1="4" y1="3" x2="32" y2="34" gradientUnits="userSpaceOnUse">
          <stop stopColor="#a78bfa" /><stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <path d="M18 2.8 32 10.4v15.2L18 33.2 4 25.6V10.4L18 2.8Z" stroke="url(#stigg-brand-gradient)" strokeWidth="1.8" />
      <path d="M23.5 11.2c-1.2-1-2.9-1.5-5.1-1.5-3.8 0-6.2 1.8-6.2 4.6 0 2.6 1.9 3.7 5.8 4.4 2.4.5 3.4.9 3.4 1.9 0 1.1-1.2 1.8-3.1 1.8-2.1 0-3.9-.7-5.4-2.1l-2.2 2.7c1.9 1.8 4.5 2.7 7.5 2.7 4.1 0 6.8-1.9 6.8-5.1 0-2.7-1.9-3.9-5.8-4.7-2.5-.5-3.5-.9-3.5-1.8 0-.9.9-1.5 2.6-1.5 1.6 0 3 .5 4.2 1.5l2-2.9Z" fill="url(#stigg-brand-gradient)" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 8);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const actions = (
    <>
      <a className="nav-login" href="https://app.stigg.io/" onClick={closeMenu}>Login</a>
      <a className="nav-cta-secondary" href="https://www.stigg.io/contact" onClick={closeMenu}>Book Walkthrough</a>
      <a className="nav-cta" href="https://docs.stigg.io/" onClick={closeMenu}>
        Install with AI <span aria-hidden="true">↗</span>
      </a>
    </>
  );

  return (
    <header className={"navbar-shell" + (scrolled ? " is-scrolled" : "")}>
      <div className="navbar-inner">
        <a className="nav-brand" href="#top" aria-label="Stigg home" onClick={closeMenu}>
          <span className="nav-mark"><BrandMark /></span><span>Stigg</span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">
          {links.map((link) => <a href={link.href} key={link.label}>{link.label}</a>)}
        </nav>
        <div className="nav-actions">{actions}</div>
        <button
          type="button"
          className="nav-menu-button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {menuOpen && (
        <nav className="nav-mobile-drawer" id="mobile-navigation" aria-label="Mobile navigation">
          {links.map((link) => <a href={link.href} key={link.label} onClick={closeMenu}>{link.label}</a>)}
          <div className="nav-mobile-actions">{actions}</div>
        </nav>
      )}
    </header>
  );
}
