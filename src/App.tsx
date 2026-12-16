import { useEffect, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navbar } from "./components/Navbar";
import { HeroConstructionStage } from "./components/HeroConstructionStage";
import { AboutSection } from "./components/AboutSection";
import { PlotsSection } from "./components/PlotsSection";
import { AmenitiesSection } from "./components/AmenitiesSection";
import { ProcessSection } from "./components/ProcessSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { FloatingWhatsAppButton } from "./components/FloatingWhatsAppButton";
import { UnderConstruction } from "./components/UnderConstruction";

const IS_UNDER_CONSTRUCTION = false;

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export function App() {
  const [selectedInterest, setSelectedInterest] = useState("");

  useEffect(() => {
    if (IS_UNDER_CONSTRUCTION) return;

    const lenis = new Lenis({
      lerp: 0.065,
      smoothWheel: true,
      syncTouch: true,
      touchMultiplier: 1.5,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const rafCallback = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(rafCallback);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const el = document.querySelector(hash);
      if (el) {
        e.preventDefault();
        const headerOffset = window.innerWidth < 768 ? -64 : -80;
        lenis.scrollTo(el as HTMLElement, { offset: headerOffset });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    const refreshTimeout = window.setTimeout(() => ScrollTrigger.refresh(), 250);

    return () => {
      window.clearTimeout(refreshTimeout);
      document.removeEventListener("click", handleAnchorClick);
      gsap.ticker.remove(rafCallback);
      lenis.destroy();
    };
  }, []);

  if (IS_UNDER_CONSTRUCTION) {
    return <UnderConstruction />;
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0F241B] overflow-x-hidden">
      <Navbar />
      <main>
        <HeroConstructionStage />
        <AboutSection />
        <PlotsSection onSelectInterest={setSelectedInterest} />
        <AmenitiesSection />
        <ProcessSection />
        <ContactSection selectedInterest={selectedInterest} />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}

export default App;
