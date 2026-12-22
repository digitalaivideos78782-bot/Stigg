import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import LogoStrip from "./components/LogoStrip.jsx";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main>
        <Hero />
        <LogoStrip />

        {/* PART 2 SLOT: <Pillars /> */}
        {/* PART 3 SLOT: <Integrations /> */}
        {/* PART 4 SLOT: <Deployment /> */}
        {/* PART 6 SLOT: <FinalCTA /> */}
      </main>
      {/* PART 6 SLOT: <Footer /> */}
    </div>
  );
}
