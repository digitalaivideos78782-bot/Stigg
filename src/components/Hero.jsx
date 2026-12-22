import TerminalCopy from "./TerminalCopy.jsx";
const metrics=[["p99 < 10ms","Entitlement checks"],["1M+ events/sec","Ingestion rate"],["1M+ entities","Per root"],["BYOC · NEW","Your VPC, fully metered"]];
const events=[
 ["credit.check","org:acme_ai","budget:gpt4-tokens","remaining: 48,291"],
 ["entitlement.eval","user:u_8f2k","feature:real-time-analytics","allowed"],
 ["credit.deduct","org:acme_ai","amount: 1,200","ledger: committed"],
 ["entitlement.eval","agent:a_bot3","feature:tool-use","allowed"]
];
export default function Hero(){return <section className="hero-section" id="top" aria-labelledby="hero-title">
 <div className="hero-container">
  <div className="hero-runtime-console" aria-label="Live runtime activity preview">
   <div className="hero-runtime-topline"><span><i/> CONNECTED TO ENFORCEMENT-NODE-US-EAST-1</span><span className="hero-runtime-live">LIVE RUNTIME</span></div>
   <div className="hero-runtime-events">{events.map(([event,org,detail,result],i)=><div className="hero-runtime-event" key={event+i}>
    <span className="hero-runtime-index">0{i+1}</span><strong>{event}</strong><span>{org}</span><span>{detail}</span><b>{result}</b>
   </div>)}</div>
  </div>
  <a className="hero-announcement" href="https://www.stigg.io/spread"><span className="hero-announcement-tag">NEW</span>
   <span className="hero-announcement-text">Spread AI Gateway. Margin on auto-pilot for every AI request <span className="hero-announcement-arrow" aria-hidden="true">→</span></span>
  </a>
  <h1 className="hero-heading" id="hero-title">Every AI request is a spend decision. <span className="hero-heading-gradient">Make it in milliseconds.</span></h1>
  <p className="hero-subheadline">The usage runtime that decides what every customer, user, and agent is allowed to do. Credits, entitlements, metering, and governance in a single enforcement layer.</p>
  <div className="hero-cta-row"><TerminalCopy/><a className="hero-button hero-button-primary" href="https://www.stigg.io/book-a-demo">Talk to a Human
   <svg className="hero-button-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
  </a></div>
  <div className="hero-metrics" aria-label="Platform performance metrics">{metrics.map(([value,label])=><div className="hero-metric" key={label}><span className="hero-metric-value">{value}</span><span className="hero-metric-label">{label}</span></div>)}</div>
 </div>
</section>}
