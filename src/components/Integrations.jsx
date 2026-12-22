import {useMemo,useState} from "react";
import {INTEGRATION_LOGOS,SITE_ASSETS} from "../data/siteAssets.js";
const rows=[
 ["Stripe","Billing & Invoicing","Payments and subscriptions","stripe","https://docs.stigg.io/documentation/native-integrations/billing/stripe/overview"],
 ["Airwallex","Billing & Invoicing","Global payments and invoicing","airwallex","https://docs.stigg.io/documentation/native-integrations/invoicing/overview"],
 ["Adyen","Billing & Invoicing","Enterprise payments","adyen","https://docs.stigg.io/documentation/workflows/overview"],
 ["Checkout.com","Billing & Invoicing","Payments infrastructure","checkout","https://docs.stigg.io/documentation/workflows/overview"],
 ["Zuora","Billing & Invoicing","Subscription management","zuora","https://docs.stigg.io/documentation/native-integrations/billing/zuora/overview"],
 ["Chargebee","Billing & Invoicing","Recurring revenue operations","chargebee","https://docs.stigg.io/documentation/workflows/overview"],
 ["Metronome","Billing & Invoicing","Usage-based billing","metronome","https://docs.stigg.io/documentation/workflows/overview"],
 ["Orb","Billing & Invoicing","Usage metering and pricing","orb","https://docs.stigg.io/documentation/workflows/overview"],
 ["Snowflake","Data & ERP","Warehouse sync and analytics","snowflake","https://docs.stigg.io/documentation/importing-and-exporting-data/export/snowflake"],
 ["BigQuery","Data & ERP","Cloud-native reporting","bigquery","https://docs.stigg.io/documentation/importing-and-exporting-data/export/bigquery"],
 ["Databricks","Data & ERP","Lakehouse analytics","databricks","https://docs.stigg.io/documentation/workflows/overview"],
 ["NetSuite","Data & ERP","ERP and finance operations","netsuite","https://docs.stigg.io/documentation/workflows/overview"],
 ["Rillet","Data & ERP","Accounting automation","rillet","https://docs.stigg.io/documentation/workflows/overview"],
 ["Campfire","Data & ERP","Finance operations","campfire","https://docs.stigg.io/documentation/workflows/overview"],
 ["AWS","Cloud Marketplaces","AWS Marketplace","aws","https://docs.stigg.io/documentation/native-integrations/marketplaces/aws-marketplace"],
 ["GCP","Cloud Marketplaces","Google Cloud Marketplace","gcp","https://docs.stigg.io/documentation/workflows/overview"],
 ["Azure","Cloud Marketplaces","Microsoft Azure Marketplace","azure","https://docs.stigg.io/documentation/workflows/overview"],
 ["HubSpot","CRM & CPQ","Customer lifecycle data","hubspot","https://docs.stigg.io/documentation/native-integrations/crm/hubspot/index"],
 ["Salesforce","CRM & CPQ","CRM and customer records","salesforce","https://docs.stigg.io/documentation/native-integrations/crm/salesforce/salesforce"],
 ["DealHub","CRM & CPQ","Quote-to-revenue workflows","dealhub","https://docs.stigg.io/documentation/workflows/overview"],
 ["Nue","CRM & CPQ","Revenue operations","nue","https://docs.stigg.io/documentation/workflows/overview"],
 ["Sequence","CRM & CPQ","Revenue workflows","sequence","https://docs.stigg.io/documentation/workflows/overview"],
 ["Auth0","Auth & Identity","Identity and access context","auth0","https://docs.stigg.io/documentation/native-integrations/authentication/auth0"],
 ["OpenFGA","Auth & Identity","Fine-grained authorization","openfga","https://docs.stigg.io/documentation/workflows/overview"],
 ["App Store","Messaging & Mobile","Apple App Store","appStore","https://docs.stigg.io/documentation/native-integrations/marketplaces/apple-app-store"],
 ["Slack","Messaging & Mobile","Operational notifications","slack","https://docs.stigg.io/documentation/workflows/overview"],
 ["Webhook","Messaging & Mobile","Event-driven integrations","webhook","https://docs.stigg.io/documentation/native-integrations/webhooks/index"],
 ["Email","Messaging & Mobile","Lifecycle notifications","email","https://docs.stigg.io/documentation/workflows/overview"]
].map(([name,category,detail,key,href])=>({name,category,detail,href,logo:INTEGRATION_LOGOS[key]}));
const filters=["All","Billing & Invoicing","Data & ERP","Cloud Marketplaces","CRM & CPQ","Auth & Identity","Messaging & Mobile"];
export default function Integrations(){
 const [active,setActive]=useState("All");
 const visible=useMemo(()=>rows.filter((item)=>active==="All"||item.category===active),[active]);
 return <section className="marketing-section integrations-section" id="integrations" aria-labelledby="integrations-title"><div className="section-container">
  <div className="section-heading scroll-reveal"><span className="section-kicker">FITS YOUR STACK</span><h2 id="integrations-title">Stigg works with your <span>existing billing stack</span></h2><p>Augment, don't replace. Keep your billing provider and sync customer, subscription, and usage data bi-directionally.</p></div>
  <div className="integration-filters scroll-reveal" role="group" aria-label="Filter integrations">{filters.map((filter)=><button type="button" key={filter} className={"integration-filter"+(active===filter?" active":"")} aria-pressed={active===filter} onClick={()=>setActive(filter)}>{filter}</button>)}</div>
  <div className="integrations-grid" aria-live="polite">{visible.map((item)=><a className="integration-card" href={item.href} target="_blank" rel="noreferrer" key={item.name}>
   <span className="integration-mark"><img src={item.logo} alt={item.name+" logo"} loading="lazy" decoding="async" onError={(event)=>{event.currentTarget.hidden=true}}/></span>
   <span className="integration-copy"><strong>{item.name}</strong><small>{item.detail}</small></span><span className="integration-card-arrow">↗</span>
  </a>)}</div>
  <article className="integration-testimonial scroll-reveal"><span className="testimonial-mark">“</span><div><span className="section-kicker">CUSTOMER STORY · WEBFLOW</span><blockquote>We're not the bottleneck anymore. We're the ones enabling pricing to move faster.</blockquote><p><strong>Utkarsh Sengar</strong><span>CTO, Webflow</span></p></div><img className="integration-testimonial-photo" src={SITE_ASSETS.utkarshPortrait} alt="Utkarsh Sengar" loading="lazy"/><img className="testimonial-brand-image" src={SITE_ASSETS.webflowTestimonial} alt="Webflow" loading="lazy"/></article>
 </div></section>;
}
