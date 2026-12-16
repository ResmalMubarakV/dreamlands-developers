import {
  Home,
  ShieldCheck,
  Map,
  Droplets,
  SunMedium,
  Trees,
} from "lucide-react";
import { AMENITIES } from "../data/siteData";
import { SplitLineHeading } from "./MotionPrimitives";

const AMENITY_ICONS = [Home, ShieldCheck, Map, Droplets, SunMedium, Trees];

export function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="biophilic-aura-sage text-[#0F241B] py-[clamp(2.5rem,6vw,6rem)] border-b border-[#1B4332]/12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-10 sm:mb-12">
          <div className="lg:col-span-7 space-y-3">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B4332]">
              03 / Community Infrastructure &amp; Amenities
            </span>
            <SplitLineHeading
              as="h2"
              lines={["Complete Infrastructure,", "Built for Everyday Comfort."]}
              className="font-serif text-[clamp(1.6rem,3.5vw,2.85rem)] font-medium leading-[1.15] text-[#0F241B]"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-[clamp(0.95rem,1.05vw,1.1rem)] leading-relaxed text-[#0F241B]/85">
              Every essential community facility—wide paved roads, storm drainage, water &amp; KSEB
              connections, solar street lights, and round-the-clock security—is thoughtfully provided.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {AMENITIES.map((item, idx) => {
            const Icon = AMENITY_ICONS[idx];
            return (
              <article
                key={item.code}
                className="rounded-xl sm:rounded-2xl border border-[#1B4332]/12 bg-[#FFFFFF] p-5 sm:p-6 lg:p-7 flex flex-col justify-between shadow-[0_12px_34px_-18px_rgba(15,36,27,0.08)] transition-colors hover:border-[#2D6A4F]"
              >
                <div>
                  <div className="flex items-center justify-between pb-3.5 sm:pb-4 mb-4 border-b border-[#1B4332]/12">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#1B4332]">
                      AMENITY / {item.code}
                    </span>
                    <div className="h-9 w-9 rounded-lg border border-[#1B4332]/12 bg-[#F4FAF6] flex items-center justify-center text-[#1B4332]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-serif text-xl sm:text-2xl font-medium leading-snug text-[#0F241B] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[clamp(0.95rem,1.05vw,1.1rem)] leading-relaxed text-[#0F241B]/85">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
