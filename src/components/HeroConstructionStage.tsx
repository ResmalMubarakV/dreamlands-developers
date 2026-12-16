import { useEffect, useRef, useState } from "react";
import { ArchitecturalPlanCanvas } from "./ArchitecturalPlanCanvas";

const STAGES = [
  { range: [0, 0.2], code: "STAGE 01", label: "01 — Master Plot Layout" },
  { range: [0.2, 0.45], code: "STAGE 02", label: "02 — Structural Foundation" },
  { range: [0.45, 0.75], code: "STAGE 03", label: "03 — Modern Villa Elevation" },
  { range: [0.75, 1.01], code: "STAGE 04", label: "04 — Ready-to-Move Home" },
];

export function HeroConstructionStage() {
  const pinSectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });

  const [pct, setPct] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);

  useEffect(() => {
    const section = pinSectionRef.current;
    if (!section) return;

    const onPointerMove = (e: MouseEvent) => {
      pointerRef.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    const onPointerLeave = () => {
      pointerRef.current = { x: 0, y: 0 };
    };

    section.addEventListener("mousemove", onPointerMove);
    section.addEventListener("mouseleave", onPointerLeave);

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(
      ([{ default: gsap }, { ScrollTrigger }]) => {
        if (cancelled) return;
        gsap.registerPlugin(ScrollTrigger);
        ScrollTrigger.config({ ignoreMobileResize: true });

        const proxy = { value: 0 };
        ctx = gsap.context(() => {
          gsap.to(proxy, {
            value: 1,
            ease: "none",
            scrollTrigger: {
              id: "hero-biophilic-plan",
              trigger: section,
              start: "top top",
              end: "+=320%",
              pin: true,
              scrub: 1.2,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                const p = self.progress;
                progressRef.current = p;
                setPct(Math.round(p * 100));

                const found = STAGES.findIndex((s) => p >= s.range[0] && p < s.range[1]);
                setStageIdx(found === -1 ? STAGES.length - 1 : found);
              },
            },
          });
        }, section);
      }
    );

    return () => {
      cancelled = true;
      section.removeEventListener("mousemove", onPointerMove);
      section.removeEventListener("mouseleave", onPointerLeave);
      ctx?.revert();
    };
  }, []);

  const currentStage = STAGES[stageIdx];
  const isComplete = pct >= 92;

  return (
    <section
      id="hero"
      ref={pinSectionRef}
      className="relative h-[100dvh] w-full overflow-hidden flex flex-col pt-16 sm:pt-20 lg:pt-24 biophilic-aura border-b border-[#1B4332]/12"
    >
      {/* Top-Right Compact Stage Telemetry Pill */}
      <div className="hidden lg:block absolute top-24 right-8 z-20">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/15 bg-[#FFFFFF]/95 backdrop-blur-md px-3.5 py-1.5 font-mono text-[10px] tracking-[0.12em] text-[#0F241B]">
          <span className="h-2 w-2 rounded-full bg-[#1B4332]" aria-hidden="true" />
          <span className="font-semibold text-[#0F241B]">{currentStage.code}</span>
          <span className="text-[#1B4332]/50" aria-hidden="true">|</span>
          <span>{pct}%</span>
        </div>
      </div>

      {/* Borderless Responsive Container: Vertical Stack on <1024px, 12-Col Grid on 1024px+ */}
      <div className="relative z-10 max-w-4xl lg:max-w-7xl mx-auto w-full flex-1 min-h-0 flex flex-col justify-between px-4 sm:px-8 pb-6 pt-2 lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center lg:pb-8 lg:pt-4">
        {/* Upper Stage (<1024px) | Right Open Canvas Column (1024px+) */}
        <div className="h-[42dvh] sm:h-[48dvh] lg:h-[74dvh] w-full flex items-center justify-center relative lg:order-2 lg:col-span-7">
          <div className="lg:hidden absolute top-2 right-0 z-20">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/15 bg-[#FFFFFF]/95 backdrop-blur-md px-3 py-1 font-mono text-[10px] tracking-[0.12em] text-[#0F241B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1B4332]" aria-hidden="true" />
              <span className="font-semibold text-[#0F241B]">{currentStage.code}</span>
              <span className="text-[#1B4332]/50" aria-hidden="true">|</span>
              <span>{pct}%</span>
            </div>
          </div>

          <ArchitecturalPlanCanvas progressRef={progressRef} pointerRef={pointerRef} />
        </div>

        {/* Borderless Editorial Hero Typography + Minimal Hairline Progress Bar */}
        <div className="shrink-0 w-full max-w-2xl mx-auto lg:mx-0 lg:order-1 lg:col-span-5 opacity-100 transform-none">
          <p className="font-mono text-[10px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-[#1B4332]">
            PALAKKAD, KERALA • GATED VILLA PLOTS &amp; HOME BUILDERS
          </p>

          <h1
            className="font-serif text-[clamp(2rem,4.4vw,3.85rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#0F241B] mt-2 opacity-100"
            style={{ opacity: 1, transform: "none" }}
          >
            Thoughtful Living, <span className="italic text-[#1B4332]">Built</span> for Modern
            Families.
          </h1>

          <p
            className="text-[clamp(0.92rem,1.05vw,1.08rem)] text-[#0F241B]/85 max-w-md leading-relaxed mt-3 opacity-100"
            style={{ opacity: 1, transform: "none" }}
          >
            Premium 75-plot gated community in Palakkad starting at 6 Lakh / cent with up to 90%
            loan assistance, wide tar roads, and turnkey home construction.
          </p>

          {/* Minimal Floating Progress Tracker (No Box Wrapper) */}
          <div className="max-w-md mt-5 sm:mt-6">
            <div className="flex items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#0F241B]">
              <span className="truncate">{currentStage.label}</span>
              <span className="shrink-0 font-semibold text-[#1B4332]">{pct}%</span>
            </div>

            <div
              role="progressbar"
              aria-label="Construction stage progress"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              className="w-full h-[2px] bg-[#1B4332]/15 mt-2 overflow-hidden"
            >
              <div
                className="h-full bg-[#1B4332] transition-all duration-75"
                style={{ width: `${pct}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-3 mt-4 text-[11px] font-mono uppercase tracking-[0.15em]">
              {isComplete ? (
                <a
                  href="#about"
                  className="inline-flex min-h-[36px] items-center font-medium text-[#1B4332] hover:text-[#0F241B] transition-colors"
                >
                  ↓ Explore About Us &amp; Plots
                </a>
              ) : (
                <span className="inline-flex min-h-[36px] items-center font-medium text-[#1B4332]">
                  ↓ Scroll to Build Residence
                </span>
              )}

              <a
                href="#contact"
                className="inline-flex min-h-[36px] items-center font-medium text-[#0F241B] underline decoration-[#1B4332] underline-offset-4 hover:text-[#1B4332] transition-colors shrink-0"
              >
                Consultation ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
