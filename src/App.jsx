import { useEffect,useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import LogoStrip from "./components/LogoStrip.jsx";
import Pillars from "./components/Pillars.jsx";
import Integrations from "./components/Integrations.jsx";
import Deployment from "./components/Deployment.jsx";
import FinalCTA from "./components/FinalCTA.jsx";
import Footer from "./components/Footer.jsx";
export default function App() {
 const appRef=useRef(null);
 useEffect(()=>{
  const root=appRef.current;
  if(!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
  gsap.registerPlugin(ScrollTrigger);
  const lenis=new Lenis({lerp:.085,smoothWheel:true,wheelMultiplier:.9,touchMultiplier:1.05,anchors:true});
  lenis.on("scroll",ScrollTrigger.update);
  const tick=(time)=>lenis.raf(time*1000);
  gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
  const context=gsap.context(()=>{
   gsap.fromTo(".hero-runtime-console,.hero-announcement,.hero-heading,.hero-subheadline,.hero-cta-row",
    {y:20,opacity:0},{y:0,opacity:1,duration:.82,stagger:.09,ease:"power2.out",delay:.08,clearProps:"transform,opacity"});
   gsap.utils.toArray(".scroll-reveal").forEach((element)=>gsap.fromTo(element,{y:22,opacity:0},{
    y:0,opacity:1,duration:.72,ease:"power2.out",clearProps:"transform,opacity",
    scrollTrigger:{trigger:element,start:"top 87%",once:true}
   }));
   gsap.utils.toArray(".integrations-grid,.deploy-grid,.logo-strip-grid").forEach((grid)=>{
    const cards=grid.querySelectorAll(".integration-card,.deploy-card,.logo-strip-item"); if(!cards.length)return;
    gsap.fromTo(cards,{y:15,opacity:0},{y:0,opacity:1,duration:.56,stagger:.055,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:grid,start:"top 88%",once:true}});
   });
   gsap.fromTo(".hero-metric",{y:12,opacity:0},{y:0,opacity:1,duration:.55,stagger:.08,ease:"power2.out",clearProps:"transform,opacity",scrollTrigger:{trigger:".hero-metrics",start:"top 92%",once:true}});
  },root);
  return ()=>{context.revert();gsap.ticker.remove(tick);lenis.destroy();};
 },[]);
 return <div className="app-shell" ref={appRef}><Navbar/><main><Hero/><LogoStrip/><Pillars/><Integrations/><Deployment/><FinalCTA/></main><Footer/></div>;
}
