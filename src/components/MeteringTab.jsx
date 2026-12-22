import { useEffect, useState } from "react";
import "./MeteringTab.css";
import { SITE_ASSETS } from "../data/siteAssets.js";

const BASE_RATE = 1_042_890;
const stages = [
  { label: "AI Agents", detail: "Usage events generated", status: "01 / SOURCE", icon: "✳", type: "agent" },
  { label: "Event Processing", detail: "Stream validation", status: "02 / RECEIVE", icon: "⇩", type: "process" },
  { label: "Deduplication", detail: "Idempotent event IDs", status: "03 / VALIDATE", icon: "≋", type: "dedupe" },
  { label: "Usage Aggregation", detail: "Real-time usage totals", status: "04 / COMPUTE", icon: "▥", type: "aggregate" },
  { label: "Credit Burndown", detail: "Balances reconciled", status: "05 / SETTLE", icon: "$", type: "credit" }
];
const features = [
  ["◎", "High-cardinality entity governance", "Attribute usage to the right customer, workspace, project, or agent at scale."],
  ["◇", "Customer entitlement enforcement", "Keep every event aligned with live plan limits, grants, and spend policies."],
  ["⌘", "Deploy in your VPC (BYOC)", "Run metering close to your workloads while maintaining control of your data plane."]
];

function StageGraphic({ type }) {
  const p = {
    agent: <><path d="m12 2 2.7 7.3L22 12l-7.3 2.7L12 22l-2.7-7.3L2 12l7.3-2.7L12 2Z"/><circle cx="12" cy="12" r="2"/></>,
    process: <><path d="M3 7h14l-3-3m3 3-3 3M21 17H7l3-3m-3 3 3 3"/></>,
    dedupe: <><rect x="4" y="3" width="12" height="15" rx="2"/><path d="M8 8h4M8 12h4M9 18v2h9a2 2 0 0 0 2-2V8h-4"/></>,
    aggregate: <><path d="M4 20V10m5 10V4m5 16v-7m5 7V7M2 20h20"/></>,
    credit: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18m-13 4h4"/></>
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p[type]}</svg>;
}
function FlowConnector({ index }) {
  return <svg className="metering-connector" viewBox="0 0 44 20" aria-hidden="true">
    <path className="metering-connector-track" d="M2 10H39"/><path className="metering-connector-flow" d="M2 10H39"/>
    <path className="metering-connector-arrow" d="m33 5 6 5-6 5"/>
    <circle r="2.2" className="metering-connector-particle"><animateMotion dur={`${1.15 + index * .1}s`} repeatCount="indefinite" path="M2 10H37"/></circle>
  </svg>;
}

export default function MeteringTab() {
  const [rate, setRate] = useState(BASE_RATE);
  useEffect(() => {
    const intervalId = window.setInterval(() => setRate(BASE_RATE + Math.floor(Math.random() * 1801) - 900), 900);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <section className="pillar-panel" role="tabpanel" id="panel-metering" aria-labelledby="tab-metering">
      <div className="metering-tab">
        <div className="metering-topbar">
          <span className="metering-live"><i/> LIVE INGESTION</span>
          <div className="metering-rate" aria-live="polite"><small>EVENT THROUGHPUT</small><strong>{rate.toLocaleString("en-US")}</strong><span>events/sec</span></div>
          <span className="metering-health"><i/> All systems operational</span>
        </div>
        <div className="metering-heading">
          <div><span className="metering-eyebrow">HIGH-PERFORMANCE INFRASTRUCTURE</span><h3>Usage ingestion pipeline</h3><p>From the first agent event to an accurate, enforceable customer balance.</p></div>
          <span className="metering-stage-count">5-STAGE PIPELINE</span>
        </div>
        <div className="metering-pipeline" aria-label="AI Agents, Event Processing, Deduplication, Usage Aggregation, Credit Burndown">
          {stages.map((stage, index) => <div className="metering-stage" key={stage.type}>
            <article className={`metering-node metering-node-${stage.type}`}>
              <span className="metering-node-icon"><StageGraphic type={stage.type}/></span>
              <small>{stage.status}</small><h4>{stage.label}</h4><p>{stage.detail}</p>
            </article>
            {index !== stages.length - 1 && <FlowConnector index={index}/>}
          </div>)}
        </div>
        <div className="metering-features">
          {features.map(([icon,title,copy]) => <article className="metering-feature" key={title}>
            <span>{icon}</span><div><h4>{title}</h4><p>{copy}</p></div>
          </article>)}
        </div>
        <figure className="metering-testimonial">
          <span className="metering-quote-mark" aria-hidden="true">“</span>
          <blockquote>Something new I said in our status meeting on entitlements today: ‘I think all things are possible through the power of Stigg’.</blockquote>
          <figcaption><img className="metering-avatar-image" src={SITE_ASSETS.fischerPortrait} alt="Fischer Jemison" loading="lazy" /><span className="metering-byline"><strong>Fischer Jemison</strong><small>Backend Software Engineer, PagerDuty</small></span><img className="metering-pagerduty-logo" src={SITE_ASSETS.pagerdutyTestimonial} alt="PagerDuty" loading="lazy" /></figcaption>
        </figure>
      </div>
    </section>
  );
}
