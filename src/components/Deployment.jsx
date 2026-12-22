const options = [
  { name: "Cloud API", tag: "FASTEST", description: "Go from zero to governed AI usage with a fully managed runtime.",
    features: ["Managed control plane & data plane", "Global low-latency infrastructure", "Zero ops overhead"], featured: false },
  { name: "BYOC", tag: "YOUR VPC · FULL CONTROL", description: "Run Stigg in your cloud account while keeping your data inside your perimeter.",
    features: ["Data stays inside your VPC", "Private networking & key control", "Full infrastructure visibility"], featured: true },
  { name: "BYODB", tag: "YOUR DATA LAYER", description: "Bring your own database and queue for deeper control of the data plane.",
    features: ["Own database & event queue", "Custom retention & residency", "Maximum operational control"], featured: false }
];
export default function Deployment() {
  return (
    <section className="marketing-section" id="pricing">
      <div className="section-container">
        <div className="section-heading scroll-reveal"><span className="section-kicker">DEPLOYMENT OPTIONS</span>
          <h2>Your infrastructure. <span>Your call.</span></h2>
          <p>Start with a managed API or keep every component inside your perimeter. Choose the operating model that fits your security and scale requirements.</p>
        </div>
        <div className="deploy-grid">{options.map((option) => (
          <article className={"deploy-card" + (option.featured ? " featured" : "")} key={option.name}>
            <span className="deploy-tag">{option.tag}</span><h3>{option.name}</h3><p>{option.description}</p>
            <ul>{option.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          </article>
        ))}</div>
      </div>
    </section>
  );
}