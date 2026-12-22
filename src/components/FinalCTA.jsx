import TerminalCopy from "./TerminalCopy.jsx";

export default function FinalCTA() {
  return (
    <section className="cta-section" id="final-cta" aria-labelledby="cta-title">
      <div className="cta-glow" aria-hidden="true" />
      <div className="cta-card scroll-reveal">
        <div className="cta-eyebrow"><span className="cta-eyebrow-dot" /> THE AI USAGE RUNTIME</div>
        <h2 id="cta-title">AI Usage, <span className="hero-heading-gradient">Under Control.</span></h2>
        <p className="cta-copy">Bring every token, credit, and agent spend decision into one runtime. Get started in minutes.</p>
        <div className="cta-actions">
          <TerminalCopy variant="footer" />
          <a className="cta-primary-button" href="https://www.stigg.io/contact" target="_blank" rel="noopener noreferrer">
            Book Walkthrough
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10h11M10 5l5 5-5 5" /></svg>
          </a>
        </div>
        <div className="cta-footnote"><span aria-hidden="true">✦</span> From first token to enterprise-wide governance.</div>
      </div>
    </section>
  );
}
