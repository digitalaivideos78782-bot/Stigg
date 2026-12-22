import {SITE_ASSETS} from "../data/siteAssets.js";
const options=[
 {name:"Cloud API",tag:"FULLY MANAGED",description:"Stigg-hosted. Zero infrastructure to manage. Connect via REST API or native SDKs.",detail:"Stigg-hosted runtime",features:["Zero infrastructure to manage","REST API and native SDKs","Managed upgrades and operations"],image:SITE_ASSETS.cloudApi,alt:"Stigg Cloud API deployment architecture"},
 {name:"BYOC",tag:"ENTERPRISE FAVORITE",description:"Deploy Stigg into your cloud environment. Your VPC, your security perimeter, your compliance posture.",detail:"Your cloud account",features:["Data stays inside your perimeter","Private networking and key control","Fully managed by Stigg"],image:SITE_ASSETS.byoc,alt:"Stigg BYOC deployment architecture",featured:true},
 {name:"BYODB",tag:"FULL DATA OWNERSHIP",description:"Bring your own database and event queue. Stigg writes to your schema and events flow through your SQS.",detail:"Your data layer",features:["Bring your own database","Bring your own SQS queue","You own the data layer entirely"],image:SITE_ASSETS.byodb,alt:"Stigg BYODB deployment architecture"}
];
export default function Deployment(){return <section className="marketing-section deployment-section" id="deployment" aria-labelledby="deployment-title"><div className="section-container">
 <div className="section-heading scroll-reveal"><span className="section-kicker">FLEXIBLE INFRASTRUCTURE</span><h2 id="deployment-title">Deploy your <span>way.</span></h2><p>Choose the deployment model that fits your architecture and data ownership requirements.</p></div>
 <div className="deploy-grid">{options.map((option,index)=><article className={"deploy-card scroll-reveal"+(option.featured?" featured":"")} key={option.name}>
  <div className="deploy-card-top"><span className="deploy-tag">{option.tag}</span><span className="deploy-number">0{index+1}</span></div>
  <div className="deploy-visual"><img src={option.image} alt={option.alt} loading="lazy" decoding="async" onError={(event)=>{event.currentTarget.hidden=true}}/></div>
  <h3>{option.name}</h3><p>{option.description}</p><div className="deploy-detail"><span className="deploy-detail-dot"/>{option.detail}</div>
  <ul>{option.features.map((feature)=><li key={feature}><span>✓</span>{feature}</li>)}</ul>
  {option.featured&&<span className="deploy-featured-note">YOUR VPC. FULLY METERED.</span>}
 </article>)}</div><div className="deployment-docs"><a href="https://docs.stigg.io/api-and-sdks/integration/overview" target="_blank" rel="noreferrer">Read the deployment docs ↗</a></div>
</div></section>}
