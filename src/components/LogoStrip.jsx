import { TRUSTED_LOGOS } from "../data/siteAssets.js";
export default function LogoStrip() {
  return <section className="logo-strip-section" aria-label="Trusted by engineering teams">
    <p className="logo-strip-heading">Trusted by engineering teams who operate at scale and complexity.</p>
    <div className="logo-strip-grid">
      {TRUSTED_LOGOS.map(([name,src]) => <div className="logo-strip-item" key={name}>
        <img src={src} alt={name + " logo"} loading="lazy" decoding="async" onError={(event)=>{event.currentTarget.hidden=true;}} />
      </div>)}
    </div>
  </section>;
}
