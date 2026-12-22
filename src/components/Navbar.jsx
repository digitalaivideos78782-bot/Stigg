import { useEffect, useState } from "react";
const links = [
  { label: "Product", href: "#product" },
  { label: "Developers", href: "#developers" },
  { label: "Integrations", href: "#integrations" },
  { label: "Pricing", href: "#pricing" }
];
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
    const closeOnEscape = (event) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className={"navbar-shell" + (scrolled ? " is-scrolled" : "")}>
      <div className="navbar-inner">
        <a className="nav-brand" href="#top" aria-label="Stigg home" onClick={closeMenu}>
          <span className="nav-mark"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 16.5 11.7 3l2.1 3.8-5.5 9.7H4Z" fill="#c4b5fd" /><path d="m11.4 16.5 4.2-7.4 4.2 7.4h-8.4Z" fill="#60a5fa" /></svg></span>
          <span>Stigg</span>
        </a>
        <nav className="nav-links" aria-label="Primary navigation">{links.map((link) => <a href={link.href} key={link.label}>{link.label}</a>)}</nav>
        <div className="nav-actions"><a className="nav-login" href="#footer">Login</a><a className="nav-cta" href="#final-cta">Start Free <span aria-hidden="true">↗</span></a></div>
        <button type="button" className="nav-menu-button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? <path d="m6 6 12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {menuOpen && <nav className="nav-mobile-drawer" id="mobile-navigation" aria-label="Mobile navigation">
        {links.map((link) => <a href={link.href} key={link.label} onClick={closeMenu}>{link.label}</a>)}
        <a href="#final-cta" onClick={closeMenu}>Start Free ↗</a><a href="#footer" onClick={closeMenu}>Login</a>
      </nav>}
    </header>
  );
}