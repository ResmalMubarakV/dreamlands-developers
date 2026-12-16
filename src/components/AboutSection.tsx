import { ABOUT_HIGHLIGHTS, CONTACT_INFO } from "../data/siteData";
import { BlueprintElevationStrip, SplitLineHeading } from "./MotionPrimitives";

export function AboutSection() {
  return (
    <section
      id="about"
      className="biophilic-aura-sage text-[#0F241B] pt-[clamp(2.5rem,6vw,6rem)] border-b border-[#1B4332]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-[clamp(2.5rem,6vw,5.5rem)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B4332]">
              01 / About Us
            </span>
            <SplitLineHeading
              as="h2"
              lines={["Trusted Gated Plots &", "Modern Home Builders in Palakkad."]}
              className="font-serif text-[clamp(1.6rem,3.5vw,2.85rem)] font-medium leading-[1.15] text-[#0F241B]"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-[clamp(0.95rem,1.05vw,1.1rem)] leading-relaxed text-[#0F241B]/85">
              <strong className="font-semibold text-[#0F241B]">{CONTACT_INFO.company}</strong>{" "}
              delivers secure, well-planned gated residential plots equipped with 7m wide tar roads,
              KSEB &amp; water connections, proper drainage, and solar street lights—alongside
              end-to-end residential home construction.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ABOUT_HIGHLIGHTS.map((item, idx) => (
            <article
              key={item.code}
              className={`rounded-xl sm:rounded-2xl border border-[#1B4332]/12 bg-[#FFFFFF] p-5 sm:p-6 lg:p-8 flex flex-col justify-between shadow-[0_12px_34px_-18px_rgba(15,36,27,0.08)] transition-colors hover:border-[#2D6A4F] ${
                idx === 2 ? "md:col-span-2 lg:col-span-1" : ""
              }`}
            >
              <div>
                <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#1B4332] pb-3.5 sm:pb-4 mb-4 sm:mb-5 border-b border-[#1B4332]/12">
                  {item.code}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#0F241B] mb-2.5 sm:mb-3">
                  {item.title}
                </h3>
                <p className="text-[clamp(0.95rem,1.05vw,1.1rem)] leading-relaxed text-[#0F241B]/85">
                  {item.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <BlueprintElevationStrip />
    </section>
  );
}
