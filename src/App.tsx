import { Suspense, lazy, useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroConstructionStage } from "./components/HeroConstructionStage";

const AboutSection = lazy(() =>
  import("./components/AboutSection").then((m) => ({ default: m.AboutSection }))
);
const PlotsSection = lazy(() =>
  import("./components/PlotsSection").then((m) => ({ default: m.PlotsSection }))
);
const AmenitiesSection = lazy(() =>
  import("./components/AmenitiesSection").then((m) => ({ default: m.AmenitiesSection }))
);
const ProcessSection = lazy(() =>
  import("./components/ProcessSection").then((m) => ({ default: m.ProcessSection }))
);
const ContactSection = lazy(() =>
  import("./components/ContactSection").then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import("./components/Footer").then((m) => ({ default: m.Footer }))
);
const FloatingWhatsAppButton = lazy(() =>
  import("./components/FloatingWhatsAppButton").then((m) => ({
    default: m.FloatingWhatsAppButton,
  }))
);
const UnderConstruction = lazy(() =>
  import("./components/UnderConstruction").then((m) => ({
    default: m.UnderConstruction,
  }))
);

const IS_UNDER_CONSTRUCTION = false;

export function App() {
  const [selectedInterest, setSelectedInterest] = useState("");

  useEffect(() => {
    if (IS_UNDER_CONSTRUCTION) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const initSmoothScroll = () => {
      Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]).then(([{ default: Lenis }, { default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;

        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });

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
          const target = (e.target as HTMLElement).closest(
            'a[href^="#"]'
          ) as HTMLAnchorElement | null;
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
        const refreshTimeout = window.setTimeout(() => ScrollTrigger.refresh(), 300);

        cleanup = () => {
          window.clearTimeout(refreshTimeout);
          document.removeEventListener("click", handleAnchorClick);
          gsap.ticker.remove(rafCallback);
          lenis.destroy();
        };
      });
    };

    const idleId =
      typeof window.requestIdleCallback === "function"
        ? window.requestIdleCallback(initSmoothScroll, { timeout: 600 })
        : window.setTimeout(initSmoothScroll, 80);

    return () => {
      cancelled = true;
      if (typeof window.cancelIdleCallback === "function" && typeof idleId === "number") {
        window.cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
      cleanup?.();
    };
  }, []);

  if (IS_UNDER_CONSTRUCTION) {
    return (
      <Suspense fallback={null}>
        <UnderConstruction />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0F241B] overflow-x-hidden">
      <Navbar />
      <main>
        <HeroConstructionStage />
        <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
          <AboutSection />
          <PlotsSection onSelectInterest={setSelectedInterest} />
          <AmenitiesSection />
          <ProcessSection />
          <ContactSection selectedInterest={selectedInterest} />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <FloatingWhatsAppButton />
      </Suspense>
    </div>
  );
}

export default App;
