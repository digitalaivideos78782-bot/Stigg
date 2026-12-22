import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Pillars from "./components/Pillars.jsx";
import Integrations from "./components/Integrations.jsx";
import Deployment from "./components/Deployment.jsx";
import FinalCTA from "./components/FinalCTA.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const appRef = useRef(null);
  useEffect(() => {
    const root = appRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(".hero-container > *", { y: 18, opacity: 0 }, {
        y: 0, opacity: 1, duration: .72, stagger: .1, ease: "power2.out", delay: .08, clearProps: "transform,opacity"
      });
      gsap.utils.toArray(".scroll-reveal").forEach((element) => {
        gsap.fromTo(element, { y: 22, opacity: 0 }, {
          y: 0, opacity: 1, duration: .72, ease: "power2.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 87%", once: true }
        });
      });
      gsap.utils.toArray(".deploy-card,.integration-card,.hero-metric").forEach((element) => {
        gsap.fromTo(element, { y: 12, opacity: 0 }, {
          y: 0, opacity: 1, duration: .55, ease: "power2.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 92%", once: true }
        });
      });
    }, appRef);
    return () => context.revert();
  }, []);
  return (
    <div className="app-shell" ref={appRef}>
      <Navbar />
      <main><Hero /><Pillars /><Integrations /><Deployment /><FinalCTA /></main>
      <Footer />
    </div>
  );
}