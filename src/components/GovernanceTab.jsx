import { useMemo, useState } from "react";
import "./GovernanceTab.css";

const productUsage = [
  { name: "AI Assistant Pro", amount: 80000, color: "purple" },
  { name: "Document Analysis", amount: 45000, color: "blue" },
  { name: "Code Copilot", amount: 35000, color: "cyan" },
  { name: "Image Generator", amount: 25000, color: "amber" }
];
const hierarchy = {
  org: { name: "Acme Corporation", type: "ORG", allocation: "250,000", policy: "Soft Limit", icon: "▦", tone: "org" },
  department: { name: "Engineering", type: "DEPARTMENT", allocation: "120,000", policy: "Hard Stop", icon: "⌘", tone: "department" },
  ai: { name: "AI Platform Team", type: "TEAM", allocation: "50,000", policy: "Hard Stop", icon: "✳", tone: "team" },
  backend: { name: "Backend Team", type: "TEAM", allocation: "40,000", policy: "Soft Limit", icon: "⌘", tone: "team" }
};

function ResourceNode({ item }) {
  return <div className="governance-resource">
    <span className={`governance-resource-icon governance-icon-${item.tone}`} aria-hidden="true">{item.icon}</span>
    <div className="governance-resource-main">
      <div className="governance-resource-title"><strong>{item.name}</strong><small>{item.type}</small></div>
      <div className="governance-resource-allocation"><span>Allocated budget</span><b>{item.allocation}</b></div>
    </div>
    <span className={`governance-policy governance-policy-${item.policy === "Hard Stop" ? "hard" : "soft"}`}>{item.policy}</span>
  </div>;
}

function AlertRule({ title, value, action, tone, enabled, onToggle, onValueChange }) {
  return <div className={`governance-rule governance-rule-${tone}`}>
    <div className="governance-rule-heading"><div><strong>{title}</strong><span>{value}% threshold</span></div>
      <button type="button" role="switch" aria-checked={enabled} aria-label={`${enabled ? "Disable" : "Enable"} ${title}`}
        className={`governance-toggle${enabled ? " is-on" : ""}`} onClick={onToggle}><span/></button>
    </div>
    <input type="range" className="governance-threshold" min="10" max="100" step="5" value={value}
      aria-label={`${title} percentage`} onChange={(event) => onValueChange(Number(event.target.value))}/>
    <div className="governance-rule-footer"><span>{action}</span><b>{enabled ? "ACTIVE" : "PAUSED"}</b></div>
  </div>;
}

export default function GovernanceTab() {
  const [warning, setWarning] = useState(70);
  const [critical, setCritical] = useState(90);
  const [warningEnabled, setWarningEnabled] = useState(true);
  const [criticalEnabled, setCriticalEnabled] = useState(true);
  const [selectedName, setSelectedName] = useState(productUsage[0].name);
  const total = useMemo(() => productUsage.reduce((sum, product) => sum + product.amount, 0), []);
  const selected = productUsage.find((product) => product.name === selectedName) || productUsage[0];
  const maxUsage = Math.max(...productUsage.map((product) => product.amount));

  return <section className="pillar-panel" role="tabpanel" id="panel-governance" aria-labelledby="tab-governance">
    <div className="governance-tab">
      <div className="governance-heading">
        <div><span className="governance-eyebrow">ORGANIZATION-WIDE GOVERNANCE</span>
          <h3>Self-serve spend controls, enterprise-ready.</h3>
          <p>Allocate budgets, enforce spending policies, and maintain financial control at every level of your organization.</p>
        </div>
        <span className="governance-engine"><i/> POLICY ENGINE ACTIVE</span>
      </div>

      <div className="governance-layout">
        <article className="governance-tree-card">
          <div className="governance-card-heading"><div><span>RESOURCE HIERARCHY</span><h4>Budget allocation tree</h4></div><small>4 RESOURCES</small></div>
          <div className="governance-tree">
            <ResourceNode item={hierarchy.org}/>
            <div className="governance-children">
              <ResourceNode item={hierarchy.department}/>
              <div className="governance-children governance-siblings">
                <ResourceNode item={hierarchy.ai}/>
                <ResourceNode item={hierarchy.backend}/>
              </div>
            </div>
          </div>
          <div className="governance-tree-footer"><span>✓</span> Policies inherit through the resource hierarchy</div>
        </article>

        <aside className="governance-sidepanel">
          <section className="governance-panel-card">
            <div className="governance-card-heading"><div><span>BUDGET CONTROLS</span><h4>Budgets &amp; Alert Rules</h4></div><b className="governance-control-icon">⌁</b></div>
            <AlertRule title="Warning Threshold" value={warning} action="Notify Only" tone="warning" enabled={warningEnabled}
              onToggle={() => setWarningEnabled((value) => !value)} onValueChange={setWarning}/>
            <AlertRule title="Critical Budget Alert" value={critical} action="Hard Stop" tone="critical" enabled={criticalEnabled}
              onToggle={() => setCriticalEnabled((value) => !value)} onValueChange={setCritical}/>
          </section>

          <section className="governance-panel-card governance-usage-card">
            <div className="governance-card-heading"><div><span>USAGE BREAKDOWN</span><h4>Product Usage Distribution</h4></div><small>{total.toLocaleString("en-US")} TOTAL</small></div>
            <div className="governance-selected-product"><span>SELECTED PRODUCT</span><strong>{selected.name}</strong><b>{selected.amount.toLocaleString("en-US")}</b></div>
            <div className="governance-chart" role="group" aria-label="Select a product to inspect usage">
              {productUsage.map((product) => {
                const active = product.name === selectedName;
                const width = product.amount / maxUsage * 100;
                return <button type="button" key={product.name} className={`governance-chart-row governance-chart-${product.color}${active ? " is-selected" : ""}`}
                  aria-pressed={active} onClick={() => setSelectedName(product.name)}>
                  <span>{product.name}</span><i className="governance-chart-track"><b style={{width:`${width}%`}}/></i><strong>{product.amount.toLocaleString("en-US")}</strong>
                </button>;
              })}
            </div>
          </section>
        </aside>
      </div>
    </div>
  </section>;
}
