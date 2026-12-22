const logos = [
  { name: "Miro", viewBox: "0 0 112 32", content: <text x="2" y="25" fontFamily="Arial,sans-serif" fontSize="27" fontWeight="750" letterSpacing="-1.8">miro</text> },
  { name: "Webflow", viewBox: "0 0 130 32", content: <><path d="M2 8h11l4 10 4-10h10l-9 18H21l-5-10-5 10H8L2 8Z" /><text x="33" y="25" fontFamily="Arial,sans-serif" fontSize="23" fontWeight="700" letterSpacing="-1.3">webflow</text></> },
  { name: "PagerDuty", viewBox: "0 0 158 32", content: <><path d="M5 8a8 8 0 0 1 16 0v3a8 8 0 0 1-16 0V8Zm3 0v3a5 5 0 0 0 10 0V8a5 5 0 0 0-10 0Z" /><circle cx="13" cy="25" r="2" /><text x="28" y="23" fontFamily="Arial,sans-serif" fontSize="19" fontWeight="700" letterSpacing="-.7">PagerDuty</text></> },
  { name: "Upwork", viewBox: "0 0 116 32", content: <><path d="M4 8h5v10c0 3 1 4 4 4s4-2 4-5V8h5v10c0 7-4 9-9 9s-9-3-9-9V8Z" /><path d="M25 8h5v2c1-2 3-3 6-3 5 0 9 4 9 10s-4 10-9 10c-2 0-4-1-6-3v7h-5V8Zm10 14c3 0 5-2 5-5s-2-5-5-5-5 2-5 5 2 5 5 5Z" /><text x="48" y="25" fontFamily="Arial,sans-serif" fontSize="22" fontWeight="700" letterSpacing="-1.1">upwork</text></> },
  { name: "Productboard", viewBox: "0 0 166 32", content: <><path d="M4 5h16a7 7 0 0 1 0 14h-8v8H4V5Zm8 6v4h7a2 2 0 0 0 0-4h-7Z" /><text x="28" y="24" fontFamily="Arial,sans-serif" fontSize="18" fontWeight="700" letterSpacing="-.65">productboard</text></> },
  { name: "Qlik", viewBox: "0 0 90 32", content: <><path d="M3 16a13 13 0 1 1 26 0 13 13 0 0 1-26 0Zm5 0a8 8 0 1 0 16 0 8 8 0 0 0-16 0Z" /><path d="m23 23 8 7h-7l-6-6" /><text x="37" y="24" fontFamily="Arial,sans-serif" fontSize="23" fontWeight="700" letterSpacing="-1.2">Qlik</text></> },
  { name: "HackerOne", viewBox: "0 0 154 32", content: <><path d="M4 5h7v8h9V5h7v22h-7v-8h-9v8H4V5Z" /><text x="34" y="23" fontFamily="Arial,sans-serif" fontSize="19" fontWeight="700" letterSpacing="-.8">HackerOne</text></> },
  { name: "Drata", viewBox: "0 0 112 32", content: <><path d="M5 5h9c8 0 13 4 13 11s-5 11-13 11H5V5Zm7 6v10h2c4 0 6-2 6-5s-2-5-6-5h-2Z" /><text x="33" y="24" fontFamily="Arial,sans-serif" fontSize="22" fontWeight="700" letterSpacing="-.7">drata</text></> },
  { name: "Atlan", viewBox: "0 0 112 32", content: <><path d="m4 25 9-20h6l9 20h-7l-2-5h-7l-2 5H4Zm10-10h4l-2-5-2 5Z" /><text x="32" y="24" fontFamily="Arial,sans-serif" fontSize="22" fontWeight="700" letterSpacing="-.7">atlan</text></> }
];

export default function LogoStrip() {
  return (
    <section className="logo-strip-section" aria-label="Trusted by engineering teams">
      <p className="logo-strip-heading">Trusted by engineering teams who operate at scale and complexity.</p>
      <div className="logo-strip-grid">
        {logos.map((logo) => (
          <div className={"logo-strip-item logo-strip-" + logo.name.toLowerCase()} key={logo.name} role="img" aria-label={logo.name}>
            <svg viewBox={logo.viewBox} aria-hidden="true">{logo.content}</svg>
          </div>
        ))}
      </div>
    </section>
  );
}
