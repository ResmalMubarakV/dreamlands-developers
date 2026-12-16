import { ArrowUpRight } from "lucide-react";
import { PLOT_HIGHLIGHTS } from "../data/siteData";
import { MagneticButton, SplitLineHeading } from "./MotionPrimitives";

interface PlotsSectionProps {
  onSelectInterest: (interest: string) => void;
}

export function PlotsSection({ onSelectInterest }: PlotsSectionProps) {
  return (
    <section
      id="plots"
      className="bg-[#FFFFFF] text-[#0F241B] py-[clamp(2.5rem,6vw,6rem)] border-b border-[#1B4332]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B4332]">
              02 / Gated Community &amp; Plot Highlights
            </span>
            <SplitLineHeading
              as="h2"
              lines={["75 Residential Plots", "Ready for Immediate Living."]}
              className="font-serif text-[clamp(1.6rem,3.5vw,2.85rem)] font-medium leading-[1.15] text-[#0F241B]"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-[clamp(0.95rem,1.05vw,1.1rem)] leading-relaxed text-[#0F241B]/85">
              Starting at 6 Lakh / cent across 75 gated plots in Palakkad, backed by up to 90%
              bank loan eligibility and ready utility infrastructure.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PLOT_HIGHLIGHTS.map((item) => (
            <article
              key={item.label}
              className="rounded-xl sm:rounded-2xl border border-[#1B4332]/12 bg-[#EBF7F0]/75 p-5 sm:p-6 flex flex-col justify-between shadow-[0_12px_32px_-18px_rgba(15,36,27,0.08)]"
            >
              <div>
                <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#1B4332]">
                  {item.label}
                </span>
                <p className="mt-2 font-serif text-2xl sm:text-3xl font-semibold text-[#0F241B]">
                  {item.value}
                </p>
              </div>
              <p className="mt-4 pt-3.5 border-t border-[#1B4332]/10 text-sm leading-relaxed text-[#0F241B]/85">
                {item.detail}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl sm:rounded-2xl border border-[#1B4332]/12 bg-[#F4FAF6] px-5 sm:px-6 py-5">
          <p className="font-mono text-xs text-[#0F241B]">
            Starting rate: 6 Lakh / cent [75 plots] • Loan facility up to 90% (based on eligibility)
          </p>
          <MagneticButton
            href="#contact"
            onClick={() => onSelectInterest("Gated Community Plot (75 Plots)")}
            className="min-h-[44px] rounded-full bg-[#163828] px-6 py-3 text-xs font-semibold tracking-wide text-white hover:bg-[#22523B] shrink-0"
          >
            Enquire About Plots
            <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
