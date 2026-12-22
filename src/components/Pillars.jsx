import React, { useMemo, useRef, useState } from "react";
import CopyButton from "./CopyButton.jsx";
import MeteringTab from "./MeteringTab.jsx";
import GovernanceTab from "./GovernanceTab.jsx";
import { SITE_ASSETS } from "../data/siteAssets.js";
import "./Pillars.css";

const tabs = [
  { id: "enforcement", number: "01", title: "ENFORCEMENT" },
  { id: "credits", number: "02", title: "CREDITS" },
  { id: "entitlements", number: "03", title: "ENTITLEMENTS" },
  { id: "metering", number: "04", title: "METERING" },
  { id: "governance", number: "05", title: "GOVERNANCE" }
];

const entitlementCode = [
  "const entitlement = await stigg.getMeteredEntitlement({",
  "  customerId: req.user.id,",
  "  featureId: 'feature-cortex-ai-tokens',",
  "  requestedUsage: req.body.estimatedTokens",
  "});"
].join("\n");

function PanelHeading({ kicker, title, copy, status = "LIVE PREVIEW" }) {
  return (
    <div className="pillar-panel-heading">
      <div>
        <span className="section-kicker">{kicker}</span>
        <h3>{title}</h3>
        {copy ? <p>{copy}</p> : null}
      </div>
      <span className="pillar-status-chip"><i />{status}</span>
    </div>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <button
      type="button"
      role="switch"
      className="pillar-switch"
      aria-label={label}
      aria-checked={checked}
      onClick={onChange}
    />
  );
}

function EnforcementPanel() {
  const [gates, setGates] = useState({ credits: true, entitlements: true, governance: true });
  const gateDetails = [
    { key: "credits", title: "Credit Ledger", question: "Has sufficient credit balance?", reason: "Insufficient credit balance — top up the customer wallet to continue.", status: "402" },
    { key: "entitlements", title: "Entitlements", question: 'Entitled to "gpt-5.4" model?', reason: 'Model "gpt-5.4" is not included in this customer plan.', status: "403" },
    { key: "governance", title: "Usage Governance", question: "Within team budget?", reason: "Team budget limit reached — request blocked by spend policy.", status: "403" }
  ];
  const failedGate = gateDetails.find((gate) => !gates[gate.key]);
  const allowed = !failedGate;
  const payload = allowed
    ? { allowed: true, request_id: "req_01J8STIGG", model: "gpt-5.4", credits_remaining: 8420, decision: "approved" }
    : { allowed: false, error: failedGate.status === "402" ? "PAYMENT_REQUIRED" : "REQUEST_BLOCKED", gate: failedGate.title, reason: failedGate.reason };

  function toggle(key) {
    setGates((current) => ({ ...current, [key]: !current[key] }));
  }

  return (
    <section className="pillar-panel" role="tabpanel" id="panel-enforcement" aria-labelledby="tab-enforcement">
      <PanelHeading kicker="POLICY AT REQUEST TIME" title="Every request. Three gates. One decision." copy="Toggle any policy gate to simulate the runtime's enforcement decision in real time." />
      <div className="enforcement-layout">
        <div className="enforcement-flow">
          <div className="enforcement-origin"><span className="enforcement-origin-icon">✳</span><span>User / Agent</span><small>POST /v1/chat/completions</small></div>
          <div className="enforcement-flow-line" />
          <div className="enforcement-gates">
            {gateDetails.map((gate, index) => (
              <article className={"enforcement-gate" + (!gates[gate.key] ? " is-blocked" : "")} key={gate.key}>
                <div className="enforcement-gate-top">
                  <span className="enforcement-gate-index">GATE 0{index + 1}</span>
                  <span className="enforcement-gate-state">{gates[gate.key] ? "✓ PASS" : "× BLOCK"}</span>
                </div>
                <h4>{gate.title}</h4>
                <p>{gate.question}</p>
                <div className="enforcement-gate-toggle-row">
                  <span>{gates[gate.key] ? "ENABLED" : "DISABLED"}</span>
                  <Toggle checked={gates[gate.key]} onChange={() => toggle(gate.key)} label={"Toggle " + gate.title} />
                </div>
              </article>
            ))}
          </div>
          <div className="enforcement-outcome-line" />
          <div className={"enforcement-outcome" + (!allowed ? " is-blocked" : "")}>
            <span className="enforcement-outcome-icon">{allowed ? "✓" : "×"}</span>
            {allowed ? "LLM · Request forwarded" : "403 Request blocked"}
          </div>
        </div>

        <div className="enforcement-console" aria-live="polite">
          <div className="enforcement-console-head">
            <span className="enforcement-console-title">Runtime decision console</span>
            <span className="enforcement-console-window"><i /><i /><i /></span>
          </div>
          <div className={"enforcement-result" + (!allowed ? " is-blocked" : "")}>
            <span>{allowed ? "●" : "●"}</span>
            {allowed ? "200 OK — Request Allowed" : failedGate.status + " — Request Blocked"}
          </div>
          {!allowed ? <p className="enforcement-reason"><strong>{failedGate.title}:</strong> {failedGate.reason}</p> : (
            <div className="enforcement-perf"><span>P99 &lt; 10MS</span><span>ZERO OVERDRAFT</span></div>
          )}
          <pre className="enforcement-json"><code>{JSON.stringify(payload, null, 2)}</code></pre>
        </div>
      </div>
    </section>
  );
}

const initialLedger = [
  { id: "seed-1", description: "AI compute · inference batch", type: "DEBIT", amount: -2840 },
  { id: "seed-2", description: "Templates · generation", type: "DEBIT", amount: -120 },
  { id: "seed-3", description: "Monthly wallet allocation", type: "CREDIT", amount: 5000 }
];
const INITIAL_SPEND = 14166;
const DEDUCTION = 500;

function CreditsPanel() {
  const [spend, setSpend] = useState(INITIAL_SPEND);
  const [ledger, setLedger] = useState(initialLedger);
  const [deductions, setDeductions] = useState(0);
  const ledgerSequence = useRef(0);
  const nextLedgerId = () => "ledger-" + (++ledgerSequence.current);
  const sources = [
    { name: "AI compute", base: 7440, color: "purple" },
    { name: "Templates", base: 3995, color: "blue" },
    { name: "Analytics", base: 2731, color: "green" }
  ];
  const total = sources.reduce((sum, source) => sum + source.base, 0);
  const displayedSources = useMemo(() => {
    const remaining = spend - INITIAL_SPEND;
    return sources.map((source, index) => ({
      ...source,
      value: source.base + (index === 0 ? remaining : 0)
    }));
  }, [spend]);

  function simulateDeduction() {
    const next = spend + DEDUCTION;
    const entry = {
      id: nextLedgerId(),
      description: "Simulated token deduction",
      type: "DEBIT",
      amount: -DEDUCTION
    };
    setSpend(next);
    setDeductions((count) => count + 1);
    setLedger((current) => [entry, ...current]);
  }

  function reset() {
    const delta = spend - INITIAL_SPEND;
    if (delta > 0) {
      setLedger((current) => [{
        id: nextLedgerId(),
        description: "Simulation reset · audit adjustment",
        type: "CREDIT",
        amount: delta
      }, ...current]);
    }
    setSpend(INITIAL_SPEND);
    setDeductions(0);
  }

  const progress = Math.min(100, (spend / 20000) * 100);

  return (
    <section className="pillar-panel" role="tabpanel" id="panel-credits" aria-labelledby="tab-credits">
      <PanelHeading kicker="FINANCIAL-GRADE CREDITS" title="A wallet built for every AI token." copy="Unified spend visibility with a real-time balance and an append-only ledger." status="LEDGER LIVE" />
      <div className="credits-summary-grid">
        <article className="credits-card">
          <span className="credits-card-kicker">TOTAL SPEND · LAST 30 DAYS</span>
          <div className="credits-total">{spend.toLocaleString("en-US")} <small>AI Tokens</small></div>
          <p className="credits-muted">Live simulation · {deductions} deduction{deductions === 1 ? "" : "s"} applied</p>
          <div className="credits-budget-row"><span>Monthly usage meter</span><strong>{progress.toFixed(1)}% of 20,000</strong></div>
          <div className="credits-progress"><span style={{ width: progress + "%" }} /></div>
          <div className="credits-actions">
            <button type="button" className="credits-button" onClick={simulateDeduction}>− Simulate 500 Token Deduction</button>
            <button type="button" className="credits-button secondary" onClick={reset}>Reset</button>
          </div>
        </article>
        <article className="credits-card">
          <div className="credits-source-heading"><span>Top sources breakdown</span><small>14,166 TOKENS BASELINE</small></div>
          {displayedSources.map((source) => (
            <div className="credits-source" key={source.name}>
              <div className="credits-source-top"><span>{source.name}</span><strong>{source.value.toLocaleString("en-US")}</strong></div>
              <div className="credits-source-track"><span className={source.color} style={{ width: Math.max(0, (source.value / Math.max(total + Math.max(0, spend - INITIAL_SPEND), 1)) * 100) + "%" }} /></div>
            </div>
          ))}
        </article>
      </div>

      <div className="credits-visual-assets" aria-label="Stigg credit usage visualizations">
        <img className="credits-visual-dashboard" src={SITE_ASSETS.creditsDashboard} alt="Stigg credit usage dashboard" loading="lazy" />
        <div className="credits-visual-details">
          <img src={SITE_ASSETS.creditsUnderTheHood} alt="Stigg credits architecture diagram" loading="lazy" />
          <img src={SITE_ASSETS.creditLedger} alt="Stigg immutable credit ledger visualization" loading="lazy" />
        </div>
      </div>
      <article className="credits-card credits-ledger-card">
        <div className="credits-ledger-heading"><span>Immutable activity ledger</span><small>APPEND-ONLY · {ledger.length} ENTRIES</small></div>
        <div className="credits-ledger-list" aria-live="polite">
          {ledger.map((entry) => (
            <div className="credits-ledger-row" key={entry.id}>
              <span>{entry.description}</span><small>{entry.type}</small>
              <b className={entry.type === "CREDIT" ? "is-credit" : ""}>{entry.amount > 0 ? "+" : "−"}{Math.abs(entry.amount).toLocaleString("en-US")}</b>
            </div>
          ))}
        </div>
      </article>

      <div className="credits-ledger-bottom" aria-label="Credit platform features">
        <span className="credits-feature"><strong>Correctness</strong> · Double-entry</span>
        <span className="credits-feature"><strong>Real-Time Balance</strong> · &lt;10ms</span>
        <span className="credits-feature"><strong>Auditability</strong> · ASC 606</span>
        <span className="credits-feature"><strong>Scalability</strong></span>
      </div>

      <figure className="credits-testimonial">
        <span className="credits-quote-mark" aria-hidden="true">“</span>
        <div>
          <blockquote>Three months ago, we didn't even have AI credits. Now we have a fully functioning hybrid model with enforcement, resets, and visibility across the stack.</blockquote>
          <cite><strong>Yulia Walsh</strong> · Head of Growth at Miro</cite>
        </div>
      </figure>
    </section>
  );
}

function EntitlementsPanel() {
  return (
    <section className="pillar-panel" role="tabpanel" id="panel-entitlements" aria-labelledby="tab-entitlements">
      <PanelHeading kicker="ENTITLEMENTS AS CODE" title="Plans that translate directly into access." copy="Define product limits once, then enforce them in your request path." status="SDK READY" />
      <div className="entitlements-grid">
        <article className="entitlements-plan">
          <div className="entitlements-plan-head">
            <div><span className="entitlements-plan-kicker">ACTIVE PLAN CONFIGURATION</span><h3 className="entitlements-plan-name">plan-cortex-ai-pro</h3></div>
            <span className="entitlements-version">● v1 Latest</span>
          </div>
          <div className="entitlements-plan-divider" />
          <div className="entitlements-list-heading"><span>ENTITLEMENT</span><span>CONFIGURATION</span></div>
          {[
            ["AI messages", "1,000/mo"],
            ["AI tokens", "1,000,000/mo"],
            ["File uploads", "50/mo"],
            ["Context window", "200,000 tokens"],
            ["Model tier", "2 tiers"],
            ["API access", "Access granted"]
          ].map(([label, value]) => (
            <div className="entitlements-row" key={label}>
              <span>{label}</span><strong className={label === "API access" ? "entitlements-allowed" : ""}>{value}</strong>
            </div>
          ))}
          <div className="entitlements-sync"><i /> All entitlements synchronized <span>Just now</span></div>
        </article>

        <article className="entitlements-ide">
          <div className="entitlements-ide-head">
            <span className="entitlements-window-dots"><i /><i /><i /></span>
            <span className="entitlements-file">TS&nbsp; token-usage.ts</span>
            <CopyButton value={entitlementCode} className="entitlements-copy" label="Copy Code" copiedLabel="Copied!" ariaLabel="Copy entitlement code" />
          </div>
          <div className="entitlements-code-wrap">
            <span className="entitlements-code-label">TYPESCRIPT</span>
            <pre className="entitlements-code"><code><span className="syntax-keyword">const</span> entitlement = <span className="syntax-keyword">await</span> stigg.<span className="syntax-function">getMeteredEntitlement</span>({"{"}
{"\n"}{"  "}customerId: req.user.id,
{"\n"}{"  "}featureId: <span className="syntax-string">'feature-cortex-ai-tokens'</span>,
{"\n"}{"  "}requestedUsage: req.body.estimatedTokens
{"\n"}{"});"}</code></pre>
          </div>
          <div className="entitlements-ide-foot"><span>● Runtime connected</span><span>UTF-8 · TypeScript</span></div>
        </article>
      </div>
    </section>
  );
}

export default function Pillars() {
  const [activeTab, setActiveTab] = useState("enforcement");
  const tabRefs = React.useRef([]);

  function handleKeyDown(event, index) {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + tabs.length - 1) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    setActiveTab(tabs[next].id);
    tabRefs.current[next]?.focus();
  }

  const panels = {
    enforcement: <EnforcementPanel />,
    credits: <CreditsPanel />,
    entitlements: <EntitlementsPanel />,
    metering: <MeteringTab />,
    governance: <GovernanceTab />
  };

  return (
    <section className="marketing-section pillars-section" id="product">
      <div className="section-container">
        <div className="section-heading scroll-reveal">
          <span className="section-kicker">THE STIGG RUNTIME</span>
          <h2>One runtime. <span>Five primitives.</span></h2>
          <p>Stigg sits in the request path, turning product policy into real-time decisions. Explore the primitives behind a safer, more predictable AI business.</p>
        </div>
        <div className="pillars-shell scroll-reveal">
          <div className="pillars-tabs" role="tablist" aria-label="Stigg architecture">
            {tabs.map((tab, index) => (
              <button
                key={tab.id}
                ref={(node) => { tabRefs.current[index] = node; }}
                type="button"
                className="pillar-tab"
                id={"tab-" + tab.id}
                role="tab"
                aria-selected={activeTab === tab.id}
                aria-controls={"panel-" + tab.id}
                tabIndex={activeTab === tab.id ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                <span className="pillar-tab-num">{tab.number}</span>
                <span className="pillar-tab-label">{tab.title}</span>
                <span className="pillar-tab-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <div className="pillar-stage">
            {tabs.map((tab) => (
              <div key={tab.id} hidden={activeTab !== tab.id}>
                {activeTab === tab.id ? panels[tab.id] : null}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
