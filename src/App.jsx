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
        y: 0, opacity: 1, duration: 0.72, stagger: 0.1,
        ease: "power2.out", delay: 0.08, clearProps: "transform,opacity"
      });

      gsap.utils.toArray(".scroll-reveal").forEach((element) => {
        gsap.fromTo(element, { y: 22, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.72, ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: { trigger: element, start: "top 87%", once: true }
        });
      });

      gsap.utils.toArray(".integrations-grid,.deploy-grid").forEach((grid) => {
        const cards = grid.querySelectorAll(".integration-card,.deploy-card");
        if (!cards.length) return;
        gsap.fromTo(cards, { y: 16, opacity: 0 }, {
          y: 0, opacity: 1, duration: 0.58, stagger: 0.09,
          ease: "power2.out", clearProps: "transform,opacity",
          scrollTrigger: { trigger: grid, start: "top 88%", once: true }
        });
      });

      gsap.fromTo(".hero-metric", { y: 12, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.55, stagger: 0.08,
        ease: "power2.out", clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".hero-metrics", start: "top 92%", once: true }
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div className="app-shell" ref={appRef}>
      <Navbar />
      <main>
        <Hero />
        <Pillars />
        <Integrations />
        <Deployment />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
