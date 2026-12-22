import {useEffect,useRef,useState} from "react";
import {SITE_ASSETS} from "../data/siteAssets.js";
const menus={
 product:{label:"Product",eyebrow:"THE STIGG RUNTIME",heading:"Usage control for every AI request.",copy:"A unified enforcement layer for credits, entitlements, metering, and governance.",items:[
 ["Entitlements","Real-time access checks and usage limits","https://www.stigg.io/product/entitlements"],
 ["Metering / BYOC","Event ingestion and aggregation in your cloud","https://www.stigg.io/product/byoc-metering"],
 ["Contract Management & Invoicing","Termed contracts, provisioning, and invoicing","https://www.stigg.io/product/contract-management-invoicing"],
 ["AI Credits","Financial-grade wallets and auditable ledgers","https://www.stigg.io/product/ai-credits-engine"],
 ["AI Usage Control","User and agent-level limits and budgets","https://www.stigg.io/product/ai-usage-governance"],
 ["Agent Spend Control","Usage, credits, and budgets inside every agent run","https://www.stigg.io/product/stigg-for-agents"]]},
 developers:{label:"Developers",eyebrow:"BUILD WITH STIGG",heading:"Designed for the request path.",copy:"Tools and resources to ship usage-based AI products.",items:[
 ["Documentation","SDKs, APIs, and implementation guides","https://docs.stigg.io/"],
 ["Install with AI","Set up your Stigg integration from your terminal","https://docs.stigg.io/documentation/getting-started/get-started-with-ai"],
 ["Changelog","The latest platform updates","https://changelog.stigg.io/"],
 ["Trust Center","Security and compliance resources","https://security.stigg.io/"],
 ["Status","Service health and incident history","https://status.stigg.io/"]]},
 integrations:{label:"Integrations",eyebrow:"FITS YOUR STACK",heading:"Augment, don't replace.",copy:"Bi-directional sync with billing, data, CRM, identity, and cloud providers.",items:[
 ["Billing & Invoicing","Stripe, Zuora, Chargebee, Metronome, Orb","https://docs.stigg.io/documentation/native-integrations/overview"],
 ["Data Warehouses","Snowflake, BigQuery, Databricks","https://docs.stigg.io/documentation/importing-and-exporting-data/export/snowflake"],
 ["Marketplaces","AWS, Google Cloud, and Azure","https://docs.stigg.io/documentation/native-integrations/marketplaces/aws-marketplace"],
 ["CRM & CPQ","Salesforce, HubSpot, DealHub","https://docs.stigg.io/documentation/native-integrations/crm/salesforce/salesforce"],
 ["Auth & Notifications","Auth0, OpenFGA, Slack, email, and webhooks","https://docs.stigg.io/documentation/native-integrations/overview"]]},
 resources:{label:"Resources",eyebrow:"LEARN WITH STIGG",heading:"Ideas for the AI economy.",copy:"Product stories, technical deep dives, and the community shaping usage-based AI.",items:[
 ["Blog","Deep dives on credits, metering, and AI pricing","https://www.stigg.io/blog"],
 ["Customers","How teams run Stigg in production","https://www.stigg.io/customers"],
 ["HTTP 402","Community of monetization leaders","https://www.stigg.io/http402"],
 ["After Tokens","Where AI financial engineers meet","https://www.stigg.io/after-tokens"],
 ["Partners","Training, co-selling, and deal registration","https://www.stigg.io/partners"]]}
};
export default function Navbar(){
 const [scrolled,setScrolled]=useState(false),[active,setActive]=useState(null),[mobile,setMobile]=useState(false);
 const root=useRef(null);
 useEffect(()=>{const fn=()=>setScrolled(window.scrollY>8);fn();window.addEventListener("scroll",fn,{passive:true});return()=>window.removeEventListener("scroll",fn)},[]);
 useEffect(()=>{const key=(e)=>{if(e.key==="Escape"){setActive(null);setMobile(false)}};const outside=(e)=>{if(root.current&&!root.current.contains(e.target))setActive(null)};
 window.addEventListener("keydown",key);document.addEventListener("pointerdown",outside);return()=>{window.removeEventListener("keydown",key);document.removeEventListener("pointerdown",outside)}},[]);
 const close=()=>{setActive(null);setMobile(false)};
 return <header ref={root} className={"navbar-shell"+(scrolled?" is-scrolled":"")}><div className="navbar-inner">
  <a className="nav-brand" href="#top" aria-label="Stigg home" onClick={close}><img src={SITE_ASSETS.brandLogo} alt="Stigg"/></a>
  <nav className="nav-links" aria-label="Primary navigation">{Object.entries(menus).map(([key,menu])=><button type="button" key={key} className="nav-menu-trigger" aria-expanded={active===key} aria-controls="nav-mega-menu" onClick={()=>setActive(active===key?null:key)}>{menu.label}<span aria-hidden="true">⌄</span></button>)}<a href="https://www.stigg.io/pricing">Pricing</a></nav>
  <div className="nav-actions"><a className="nav-login" href="https://app.stigg.io/">Login</a><a className="nav-cta-secondary" href="https://www.stigg.io/book-a-demo">Book Walkthrough</a><a className="nav-cta" href="https://docs.stigg.io/documentation/getting-started/get-started-with-ai">Install with AI <span>↗</span></a></div>
  <button type="button" className="nav-menu-button" aria-label={mobile?"Close navigation menu":"Open navigation menu"} aria-expanded={mobile} aria-controls="mobile-navigation" onClick={()=>setMobile(!mobile)}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">{mobile?<path d="m6 6 12 12M18 6 6 18"/>:<path d="M4 7h16M4 12h16M4 17h16"/>}</svg></button>
 </div>
 {active&&<div className="nav-mega" id="nav-mega-menu"><div className="nav-mega-intro"><span className="nav-mega-eyebrow">{menus[active].eyebrow}</span><h2>{menus[active].heading}</h2><p>{menus[active].copy}</p>
  {active==="product"&&<a className="nav-mega-feature" href="https://www.stigg.io/spread" onClick={close}><img src={SITE_ASSETS.spreadGateway} alt="Spread AI Gateway dashboard" loading="lazy"/><span><b>NEW · SPREAD AI GATEWAY</b><strong>Margin on auto-pilot</strong><small>Request early access ↗</small></span></a>}
  {active==="resources"&&<><a className="nav-mega-feature" href="https://www.stigg.io/blog-posts/entitlements-untangled-the-modern-way-to-software-monetization" onClick={close}><img src={SITE_ASSETS.navBlog} alt="Engineering deep dive" loading="lazy"/><span><b>ENGINEERING DEEP DIVE</b><strong>What are entitlements?</strong><small>Read the guide ↗</small></span></a><a className="nav-mega-feature" href="https://www.stigg.io/partners" onClick={close}><img src={SITE_ASSETS.navPartners} alt="Stigg partner program illustration" loading="lazy"/><span><b>PARTNERS</b><strong>Partner with Stigg</strong><small>Become a partner ↗</small></span></a></>}
 </div><div className="nav-mega-links">{menus[active].items.map(([title,desc,href])=><a href={href} key={title} onClick={close}><strong>{title}</strong><span>{desc}</span><i>↗</i></a>)}</div></div>}
 {mobile&&<nav className="nav-mobile-drawer" id="mobile-navigation" aria-label="Mobile navigation">
  <a href="#product" onClick={close}>Product</a><a href="https://docs.stigg.io/" onClick={close}>Developers</a><a href="#integrations" onClick={close}>Integrations</a><a href="#deployment" onClick={close}>Deployment</a><a href="https://www.stigg.io/pricing" onClick={close}>Pricing</a>
  <div className="nav-mobile-actions"><a href="https://app.stigg.io/" onClick={close}>Login</a><a href="https://www.stigg.io/book-a-demo" onClick={close}>Book Walkthrough</a><a href="https://docs.stigg.io/documentation/getting-started/get-started-with-ai" onClick={close}>Install with AI</a></div>
 </nav>}
 </header>;
}
