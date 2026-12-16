import { motion } from "framer-motion";
import { PROCESS_STEPS } from "../data/siteData";
import { SplitLineHeading } from "./MotionPrimitives";

export function ProcessSection() {
  return (
    <section
      id="process"
      className="relative bg-[#FFFFFF] text-[#0F241B] border-b border-[#1B4332]/12 py-[clamp(2.5rem,6vw,6rem)]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="space-y-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B4332]">
              04 / Simple Buying &amp; Building Process
            </span>
            <SplitLineHeading
              as="h2"
              lines={["Four Clear Steps,", "From Plot Visit to Keys."]}
              className="font-serif text-[clamp(1.6rem,3.5vw,2.85rem)] font-medium leading-[1.15] text-[#0F241B]"
            />
          </div>
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#1B4332]">
            CLEAR &amp; GUIDED PROCESS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PROCESS_STEPS.map((stage, idx) => (
            <motion.article
              key={stage.step}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="rounded-xl sm:rounded-2xl border border-[#1B4332]/12 bg-[#F4FAF6] p-5 sm:p-6 flex flex-col justify-between shadow-[0_12px_34px_-18px_rgba(15,36,27,0.08)] transition-colors hover:border-[#2D6A4F]"
            >
              <div>
                <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[#1B4332]/12">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#163828] font-mono text-xs font-medium text-white">
                    {stage.step}
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1B4332]">
                    STEP {stage.step}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#0F241B] mb-2.5">
                  {stage.title}
                </h3>

                <p className="text-[clamp(0.95rem,1.05vw,1.1rem)] leading-relaxed text-[#0F241B]/85">
                  {stage.summary}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
