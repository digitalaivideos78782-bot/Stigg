const options = [
  { name: "Cloud API", tag: "FULLY MANAGED", description: "Stigg-hosted runtime. Go live without provisioning or maintaining infrastructure.", detail: "Stigg-hosted", features: ["Zero infrastructure to manage", "REST API & native SDKs", "Managed upgrades and operations"], featured: false },
  { name: "BYOC", tag: "ENTERPRISE FAVORITE", description: "Your VPC, your compliance posture, managed by Stigg.", detail: "Your cloud account", features: ["Data stays inside your perimeter", "Private networking & key control", "Stigg-managed deployment"], featured: true },
  { name: "BYODB", tag: "FULL DATA OWNERSHIP", description: "Bring your own database and SQS queue. Keep your data layer in your hands.", detail: "Your data layer", features: ["Bring your own database", "Bring your own SQS queue", "100% data ownership"], featured: false }
];

export default function Deployment() {
  return (
    <section className="marketing-section deployment-section" id="deployment" aria-labelledby="deployment-title">
      <div className="section-container">
        <div className="section-heading scroll-reveal">
          <span className="section-kicker">FLEXIBLE INFRASTRUCTURE</span>
          <h2 id="deployment-title">Deploy your <span>way.</span></h2>
          <p>Choose the deployment model that matches your architecture, security requirements, and operating model.</p>
        </div>
        <div className="deploy-grid">
          {options.map((option, index) => (
            <article className={"deploy-card scroll-reveal" + (option.featured ? " featured" : "")} key={option.name}>
              <div className="deploy-card-top"><span className="deploy-tag">{option.tag}</span>
                <span className="deploy-number">0{index + 1}</span></div>
              <div className="deploy-icon" aria-hidden="true">{index === 0 ? "⌘" : index === 1 ? "◈" : "▤"}</div>
              <h3>{option.name}</h3><p>{option.description}</p>
              <div className="deploy-detail"><span className="deploy-detail-dot" />{option.detail}</div>
              <ul>{option.features.map((feature) => <li key={feature}><span aria-hidden="true">✓</span>{feature}</li>)}</ul>
              {option.featured && <span className="deploy-featured-note">CONTROL WITHOUT THE OPERATIONAL LIFT</span>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
