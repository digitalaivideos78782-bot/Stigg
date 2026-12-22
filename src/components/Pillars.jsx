import React, { useRef, useState } from "react";
import CopyButton from "./CopyButton.jsx";
import MeteringTab from "./MeteringTab.jsx";
import GovernanceTab from "./GovernanceTab.jsx";

const tabs = [
  { id: "enforcement", number: "01", title: "Enforcement" },
  { id: "credits", number: "02", title: "Credits" },
  { id: "entitlements", number: "03", title: "Entitlements" },
  { id: "metering", number: "04", title: "Metering" },
  { id: "governance", number: "05", title: "Governance" }
];
const sdkCode = [
  "// Initialize Stigg's usage runtime",
  "import { Stigg } from '@stigg/node-server-sdk';",
  "",
  "const stigg = new Stigg({",
  "  apiKey: process.env.STIGG_API_KEY,",
  "});",
  "",
  "export async function validateTokenUsage(",
  "  customerId: string,",
  "  requestedUsage: number",
  ") {",
  "  const result = await",
  "    stigg.getMeteredEntitlement({",
  "      customerId,",
  "      featureId: 'feature-cortex-ai-tokens',",
  "      requestedUsage,",
  "    });",
  "",
  "  if (!result.hasAccess) {",
  "    return {",
  "      status: 402,",
  "      error: 'Insufficient AI credits',",
  "    };",
  "  }",
  "",
  "  return {",
  "    status: 200,",
  "    remaining: result.balance,",
  "  };",
  "}"
].join("\n");
const initialBalance = 84200;
const initialLedger = [
  { id: "seed-1", description: "AI Compute", type: "DEBIT", amount: -2840 },
  { id: "seed-2", description: "Templates", type: "DEBIT", amount: -120 },
  { id: "seed-3", description: "Analytics", type: "CREDIT", amount: 5000 }
];

function PanelHeading({ kicker, title, copy, status = "LIVE PREVIEW" }) {
  return (
    <div className="pillar-panel-heading">
      <div><span className="section-kicker">{kicker}</span><h3>{title}</h3>{copy ? <p>{copy}</p> : null}</div>
      <span className="preview-chip"><i />{status}</span>
    </div>
  );
}

function EnforcementPanel() {
  const [gates, setGates] = useState({ credits: true, model: true, budget: true });
  const failedGate = !gates.credits ? "credits" : !gates.model ? "model" : !gates.budget ? "budget" : null;
  const errors = {
    credits: { status: "402 Payment Required", code: "INSUFFICIENT_CREDITS", message: "Credit balance exhausted" },
    model: { status: "403 Forbidden", code: "MODEL_NOT_ENTITLED", message: "Model access denied" },
    budget: { status: "403 Forbidden", code: "BUDGET_EXCEEDED", message: "Team budget reached" }
  };
  const error = failedGate ? errors[failedGate] : null;
  const response = error
    ? { allowed: false, code: error.code, message: error.message }
    : { allowed: true, credits_remaining: 8420, model: "gpt-4.1" };

  function toggleGate(key) {
    setGates((current) => ({ ...current, [key]: !current[key] }));
  }

  return (
    <section className="pillar-panel" role="tabpanel" id="panel-enforcement" aria-labelledby="tab-enforcement">
      <PanelHeading kicker="POLICY AT REQUEST TIME" title="AI request simulator" copy="Change a policy input to see Stigg evaluate the request in real time." />
      <div className="tab1-grid">
        <article className="tab1-card">
          <h4>Request context</h4>
          {[["credits", "Credit balance"], ["model", "Model access"], ["budget", "Team budget"]].map(([key, label]) => (
            <div className="tab1-toggle-row" key={key}>
              <span>{label}</span>
              <button type="button" className="tab1-switch" aria-label={"Toggle " + label}
                aria-pressed={gates[key]} onClick={() => toggleGate(key)} />
            </div>
          ))}
          <div className="tab1-request">POST <b>/v1/chat/completions</b><br />model: gpt-4.1<br />tokens: 2,048</div>
        </article>
        <article className="tab1-card" aria-live="polite">
          <h4>Runtime response</h4>
          <div className={"tab1-status" + (error ? " blocked" : "")}>{error ? error.status : "200 OK"}</div>
          <pre className="tab1-json">{JSON.stringify(response, null, 2)}</pre>
          <div className="tab1-latency">Decision latency <strong>{error ? "4.2ms" : "6.8ms"}</strong></div>
        </article>
      </div>
    </section>
  );
}

function CreditsPanel() {
  const [balance, setBalance] = useState(initialBalance);
  const [ledger, setLedger] = useState(initialLedger);
  const [spendCount, setSpendCount] = useState(0);
  const debit = 2840;
  const percent = Math.max(0, Math.min(100, balance / 120000 * 100));

  function spendCredits() {
    if (balance < debit) return;
    setBalance((current) => current - debit);
    setSpendCount((count) => count + 1);
    setLedger((current) => [
      { id: "spend-" + Date.now(), description: "Inference batch #" + (spendCount + 1), type: "DEBIT", amount: -debit },
      ...current
    ]);
  }

  function resetWallet() {
    const delta = initialBalance - balance;
    if (delta === 0) return;
    setBalance(initialBalance);
    setLedger((current) => [
      { id: "reset-" + Date.now(), description: "Wallet reset / top-up", type: "CREDIT", amount: delta },
      ...current
    ]);
  }

  return (
    <section className="pillar-panel" role="tabpanel" id="panel-credits" aria-labelledby="tab-credits">
      <PanelHeading kicker="FINANCIAL-GRADE CREDITS" title="Unified credit wallet" copy="One balance across every AI capability, backed by an auditable double-entry ledger." status="LEDGER LIVE" />
      <div className="tab2-wallet-grid">
        <article className="tab2-card">
          <div className="tab2-label">Workspace balance</div>
          <div className="tab2-balance">{balance.toLocaleString("en-US")} <small>cr</small></div>
          <div className="tab2-description">of 120,000 monthly credits</div>
          <div className="tab2-progress"><span style={{ width: percent + "%" }} /></div>
          <div className="tab2-progress-caption"><span>{percent.toFixed(1)}% available</span><span>120,000 cr</span></div>
          <div className="tab2-actions">
            <button className="tab2-button" type="button" onClick={spendCredits} disabled={balance < debit}>Spend 2,840 credits</button>
            <button className="tab2-button secondary" type="button" onClick={resetWallet} disabled={balance === initialBalance}>Reset wallet</button>
          </div>
          <p className="tab2-description">Every wallet action appends a new immutable ledger entry.</p>
        </article>
        <article className="tab2-card">
          <div className="tab2-ledger-title"><span>Ledger activity</span><small>APPEND-ONLY · {ledger.length} ENTRIES</small></div>
          <div className="tab2-ledger-list">
            {ledger.map((entry) => (
              <div className="tab2-ledger-row" key={entry.id}>
                <span>{entry.description}</span><small>{entry.type}</small>
                <b className={entry.type === "CREDIT" ? "credit" : ""}>{entry.amount > 0 ? "+" : "−"}{Math.abs(entry.amount).toLocaleString("en-US")}</b>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function EntitlementsPanel() {
  return (
    <section className="pillar-panel" role="tabpanel" id="panel-entitlements" aria-labelledby="tab-entitlements">
      <PanelHeading kicker="ENTITLEMENTS AS CODE" title="Entitlements, defined in code" copy="Ship flexible plans and feature access without hardcoding billing logic into your app." status="SDK READY" />
      <div className="tab3-section" aria-label="Entitlements and developer integration">
        <div className="tab3-grid">
          <article className="tab3-plan-card">
            <div className="tab3-card-top">
              <div><span className="tab3-eyebrow">ACTIVE PLAN CONFIGURATION</span><h3 className="tab3-plan-name">plan-cortex-ai-pro</h3></div>
              <span className="tab3-version"><i /> v1 · Latest</span>
            </div>
            <div className="tab3-divider" />
            <div className="tab3-table-heading"><span>ENTITLEMENT</span><span>CONFIGURATION</span></div>
            <div className="tab3-entitlement-row"><span><i>✳</i> AI Messages</span><strong>1,000 / month</strong></div>
            <div className="tab3-entitlement-row"><span><i>⌘</i> AI Tokens</span><strong>1,000,000 / month</strong></div>
            <div className="tab3-entitlement-row"><span><i>▤</i> Context Window</span><strong>200,000 tokens</strong></div>
            <div className="tab3-entitlement-row"><span><i>◇</i> Model Tier</span><strong>GPT-5.4 · Claude</strong></div>
            <div className="tab3-entitlement-row"><span><i>↗</i> API Access</span><strong className="tab3-access">Access granted</strong></div>
            <div className="tab3-plan-footer"><i /> All entitlements synchronized <span>Just now</span></div>
          </article>
          <article className="tab3-ide">
            <div className="tab3-ide-header"><div className="tab3-window-dots"><i /><i /><i /></div>
              <span>TS&nbsp; token-usage.ts</span>
              <CopyButton value={sdkCode} className="tab3-copy-btn" label="Copy Code" copiedLabel="Copied!" />
            </div>
            <div className="tab3-code-wrap"><span className="tab3-code-language">TYPESCRIPT</span>
              <pre className="tab3-code"><code>
                <span className="comment">// Initialize Stigg's usage runtime</span>{"\n"}
                <span className="kw">import</span> {"{ Stigg }"} <span className="kw">from</span> <span className="str">'@stigg/node-server-sdk'</span>;{"\n\n"}
                <span className="kw">const</span> stigg = <span className="kw">new</span> Stigg({"{"}{"\n"}
                {"  "}apiKey: process.env.<span className="prop">STIGG_API_KEY</span>,{"\n"}
                {"});"}{"\n\n"}
                <span className="kw">export async function</span> <span className="fn">validateTokenUsage</span>({"\n"}
                {"  "}customerId: <span className="type">string</span>,{"\n"}
                {"  "}requestedUsage: <span className="type">number</span>{"\n"}
                {") {"}{"\n"}
                {"  "}<span className="kw">const</span> result = <span className="kw">await</span>{"\n"}
                {"    "}stigg.<span className="fn">getMeteredEntitlement</span>({"{"}{"\n"}
                {"      "}customerId,{"\n"}
                {"      "}featureId: <span className="str">'feature-cortex-ai-tokens'</span>,{"\n"}
                {"      "}requestedUsage,{"\n"}
                {"    "}{")};"}{"\n\n"}
                {"  "}<span className="kw">if</span> (!result.hasAccess) {"{"}{"\n"}
                {"    "}<span className="kw">return</span> {"{"}{"\n"}
                {"      "}status: <span className="num">402</span>,{"\n"}
                {"      "}error: <span className="str">'Insufficient AI credits'</span>,{"\n"}
                {"    "}{"};"}{"\n"}
                {"  "}{"}"}{"\n\n"}
                {"  "}<span className="kw">return</span> {"{"}{"\n"}
                {"    "}status: <span className="num">200</span>,{"\n"}
                {"    "}remaining: result.balance,{"\n"}
                {"  "}{"};"}{"\n"}
                {"}"}
              </code></pre>
            </div>
            <div className="tab3-ide-footer"><span><i /> Runtime connected</span><span>UTF-8 · TypeScript</span></div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default function Pillars() {
  const [activeTab, setActiveTab] = useState("enforcement");
  const tabsRef = useRef([]);
  function handleKeyDown(event, index) {
    let next = index;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index + tabs.length - 1) % tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = tabs.length - 1;
    else return;
    event.preventDefault();
    setActiveTab(tabs[next].id);
    tabsRef.current[next]?.focus();
  }
  const panels = {
    enforcement: <EnforcementPanel />,
    credits: <CreditsPanel />,
    entitlements: <EntitlementsPanel />,
    metering: <MeteringTab />,
    governance: <GovernanceTab />
  };
  return (
    <section className="marketing-section" id="product">
      <div className="section-container" id="developers">
        <div className="section-heading scroll-reveal"><span className="section-kicker">THE STIGG RUNTIME</span>
          <h2>One runtime. <span>Five primitives.</span></h2>
          <p>Stigg sits in the request path, turning product policy into real-time decisions. Explore the primitives behind a safer, more predictable AI business.</p>
        </div>
        <div className="pillars-shell scroll-reveal">
          <div className="pillars-tabs" role="tablist" aria-label="Stigg architecture">
            {tabs.map((tab, index) => (
              <button key={tab.id} ref={(node) => { tabsRef.current[index] = node; }} type="button" className="pillar-tab"
                id={"tab-" + tab.id} role="tab" aria-selected={activeTab === tab.id} aria-controls={"panel-" + tab.id}
                tabIndex={activeTab === tab.id ? 0 : -1} onClick={() => setActiveTab(tab.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}>
                <span className="pillar-tab-num">{tab.number}</span><span className="pillar-tab-label">{tab.title}</span><span className="pillar-tab-arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <div className="pillar-stage">{tabs.map((tab) => (
            <div key={tab.id} hidden={activeTab !== tab.id}>{activeTab === tab.id ? panels[tab.id] : null}</div>
          ))}</div>
        </div>
      </div>
    </section>
  );
}