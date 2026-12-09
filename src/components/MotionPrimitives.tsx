import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface SplitLineHeadingProps {
  lines: string[];
  as?: "h1" | "h2" | "h3";
  className?: string;
  immediate?: boolean;
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.09,
    },
  },
};

const lineVariants = {
  hidden: { y: "100%", opacity: 0 },
  visible: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

export function SplitLineHeading({
  lines,
  as = "h2",
  className = "",
  immediate = false,
}: SplitLineHeadingProps) {
  const MotionTag = as === "h1" ? motion.h1 : as === "h3" ? motion.h3 : motion.h2;

  return (
    <MotionTag
      className={className}
      variants={containerVariants}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : {
            whileInView: "visible",
            viewport: { once: true, amount: "some" },
          })}
    >
      {lines.map((line, idx) => (
        <span key={idx} className="block overflow-hidden">
          <motion.span className="block" variants={lineVariants}>
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

interface MagneticPillProps {
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  children: React.ReactNode;
}

export function MagneticButton({
  href,
  onClick,
  type = "button",
  className = "",
  children,
}: MagneticPillProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const relX = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
      const relY = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
      xTo(relX);
      yTo(relY);
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMove);
    el.addEventListener("mouseleave", handleLeave);
    return () => {
      el.removeEventListener("mousemove", handleMove);
      el.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        onClick={onClick}
        className={`inline-flex items-center justify-center will-change-transform ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center will-change-transform ${className}`}
    >
      {children}
    </button>
  );
}

export function BlueprintElevationStrip() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const drawRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    const path = drawRef.current;
    if (!wrap || !track || !path) return;

    const length = path.getTotalLength();
    gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

    const ctx = gsap.context(() => {
      gsap.to(path, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top 88%",
          end: "bottom 25%",
          scrub: 0.7,
        },
      });

      gsap.fromTo(
        track,
        { xPercent: -5 },
        {
          xPercent: 5,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.8,
          },
        }
      );
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative overflow-hidden border-t border-[#1B4332]/12 bg-[#EBF7F0]/75 py-7"
    >
      <div ref={trackRef} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.18em] text-[#0F241B]/65 mb-3">
          <span>MODERN RESIDENTIAL ELEVATION</span>
          <span className="text-[#2D6A4F] font-medium">PALAKKAD • 75-PLOT GATED ENCLAVE</span>
        </div>

        <svg
          viewBox="0 0 1200 130"
          className="w-full h-auto text-[#1B4332]"
          fill="none"
          aria-label="Architectural blueprint elevation line art"
        >
          <line x1="20" y1="114" x2="1180" y2="114" stroke="#1B4332" strokeOpacity="0.18" strokeWidth="1" />
          <line x1="90" y1="106" x2="1110" y2="106" stroke="#1B4332" strokeOpacity="0.4" strokeWidth="1.2" />

          <path
            ref={drawRef}
            d="M 110 106 L 110 62 L 75 62 L 260 20 L 445 62 L 415 62 L 415 106 M 415 72 L 560 72 L 560 106 M 560 72 L 560 44 L 760 44 L 885 16 L 1065 56 L 1035 56 L 1035 106 M 170 106 L 170 72 L 355 72 L 355 106 M 625 106 L 625 56 L 745 56 L 745 106 M 805 106 L 805 64 L 975 64 L 975 106"
            stroke="#1B4332"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <g stroke="#40916C" strokeOpacity="0.7" strokeWidth="1" strokeDasharray="3 3">
            <line x1="260" y1="8" x2="260" y2="122" />
            <line x1="560" y1="22" x2="560" y2="122" />
            <line x1="885" y1="6" x2="885" y2="122" />
          </g>
        </svg>
      </div>
    </div>
  );
}
