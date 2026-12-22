import {SITE_ASSETS} from "../data/siteAssets.js";
const columns=[
 {title:"Product",links:[["Entitlements","https://www.stigg.io/product/entitlements"],["Metering / BYOC","https://www.stigg.io/product/byoc-metering"],["AI Credits","https://www.stigg.io/product/ai-credits-engine"],["AI Usage Control","https://www.stigg.io/product/ai-usage-governance"],["Agent Spend Control","https://www.stigg.io/product/stigg-for-agents"]]},
 {title:"Developers",links:[["Docs","https://docs.stigg.io/"],["Changelog","https://changelog.stigg.io/"],["Trust Center","https://security.stigg.io/"],["Status","https://status.stigg.io/"]]},
 {title:"Integrations",links:[["Stripe","https://docs.stigg.io/documentation/native-integrations/billing/stripe/overview"],["Zuora","https://docs.stigg.io/documentation/native-integrations/billing/zuora/overview"],["Salesforce","https://docs.stigg.io/documentation/native-integrations/crm/salesforce/salesforce"],["HubSpot","https://docs.stigg.io/documentation/native-integrations/crm/hubspot/index"],["Snowflake","https://docs.stigg.io/documentation/importing-and-exporting-data/export/snowflake"],["AWS Marketplace","https://docs.stigg.io/documentation/native-integrations/marketplaces/aws-marketplace"],["All integrations","https://docs.stigg.io/documentation/native-integrations/overview"]]},
 {title:"Resources",links:[["Blog","https://www.stigg.io/blog"],["Customers","https://www.stigg.io/customers"],["Pricing","https://www.stigg.io/pricing"],["After Tokens","https://www.stigg.io/after-tokens"],["Partners","https://www.stigg.io/partners"],["Terms of Use","https://www.stigg.io/terms-of-use"],["Privacy Policy","https://www.stigg.io/privacy-policy"]]}
];
export default function Footer(){return <footer className="footer-shell" id="footer"><div className="footer-inner">
 <div className="footer-grid"><div className="footer-brand"><a className="footer-logo" href="#top" aria-label="Stigg home"><img src={SITE_ASSETS.brandLogo} alt="Stigg"/></a>
 <p className="footer-tagline">The usage runtime for the AI economy.</p><a className="footer-status" href="https://status.stigg.io/"><span className="footer-status-dot"/><span>All systems normal</span><i>↗</i></a>
 <div className="footer-socials"><a href="https://www.linkedin.com/company/getstigg/" aria-label="Stigg on LinkedIn">in</a><a href="https://x.com/GetStigg/" aria-label="Stigg on X">𝕏</a><a href="https://www.youtube.com/@trystigg" aria-label="Stigg on YouTube">▶</a></div>
 </div>{columns.map((column)=><nav className="footer-link-column" aria-label={column.title} key={column.title}><h3>{column.title}</h3>{column.links.map(([label,href])=><a href={href} key={label} target="_blank" rel="noreferrer">{label}</a>)}</nav>)}</div>
 <div className="footer-bottom"><p className="footer-copyright">© 2026 Stigg. All rights reserved.</p><div className="footer-compliance" aria-label="Compliance certifications">
  <img src={SITE_ASSETS.iso9001} alt="ISO 9001:2015 certification" loading="lazy"/><img src={SITE_ASSETS.soc2} alt="AICPA SOC 2 certification" loading="lazy"/><img src={SITE_ASSETS.soc} alt="AICPA SOC certification" loading="lazy"/>
 </div></div>
</div></footer>}
