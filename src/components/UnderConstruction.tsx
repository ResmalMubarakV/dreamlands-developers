import { MapPin, Phone, Mail } from "lucide-react";
import { CONTACT_INFO } from "../data/siteData";

const WHATSAPP_URL =
  "https://wa.me/916282844739?text=Hello%20Dreamland%20Developers%2C%20I%20would%20like%20to%20enquire%20about%20your%20upcoming%20projects%20in%20Palakkad.";

export function UnderConstruction() {
  return (
    <div
      className="min-h-[100dvh] w-full overflow-x-hidden flex flex-col justify-between px-4 sm:px-8 py-8 sm:py-12 text-[#0F241B]"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage:
          "radial-gradient(circle at 75% 22%, rgba(235, 247, 240, 0.95), transparent 56%), radial-gradient(circle at 18% 82%, rgba(82, 183, 136, 0.12), transparent 55%)",
      }}
    >
      {/* Top / Center Brand Header */}
      <header className="w-full max-w-4xl mx-auto flex flex-col items-center text-center pt-2 sm:pt-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4">
          <img
            src="/Logo-Developers.png"
            alt="Pathamnumber Dreamland Developers"
            className="h-12 sm:h-14 w-auto object-contain shrink-0"
          />
          <div className="text-center sm:text-left">
            <span className="block font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] uppercase text-[#2D6A4F] leading-none">
              PATHAMNUMBER
            </span>
            <p className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.04em] uppercase text-[#0F241B] leading-tight mt-1">
              DREAMLAND DEVELOPERS
            </p>
            <span className="block font-mono text-[9.5px] font-medium tracking-[0.2em] uppercase text-[#1B4332]/70 mt-0.5">
              PRIVATE LIMITED
            </span>
          </div>
        </div>
      </header>

      {/* Main Status & Enquiry Section */}
      <main className="w-full max-w-3xl mx-auto my-10 sm:my-12 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#1B4332]/15 bg-[#EBF7F0] px-4 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#1B4332]">
          <span className="h-2 w-2 rounded-full bg-[#2D6A4F] animate-pulse" />
          <span>WEBSITE UNDER PROCESS</span>
        </div>

        <h1 className="mt-5 font-serif text-[clamp(2rem,4.6vw,3.65rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#0F241B]">
          Crafting Something <span className="italic text-[#2D6A4F]">Extraordinary.</span>
        </h1>

        <p className="mt-4 max-w-xl text-[clamp(0.95rem,1.15vw,1.1rem)] leading-relaxed text-[#1B4332]/80">
          Our official digital experience for gated villa plots &amp; turnkey home construction in
          Palakkad is currently being finalized. We will be launching shortly.
        </p>

        {/* Minimal Contact & Direct Enquiry Card */}
        <div className="mt-8 sm:mt-10 w-full max-w-2xl rounded-2xl border border-[#1B4332]/12 bg-[#FFFFFF]/95 p-6 sm:p-8 text-left shadow-[0_18px_48px_-20px_rgba(27,67,50,0.14)] space-y-6">
          {/* Direct WhatsApp CTA */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#1B4332]/12">
            <div>
              <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2D6A4F]">
                Direct Project Desk
              </span>
              <p className="mt-1 text-sm text-[#0F241B]/80">
                Enquire now for upcoming villa plots &amp; residential builds.
              </p>
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-[#1B4332] hover:bg-[#2D6A4F] px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-sm transition-colors"
            >
              <svg viewBox="0 0 32 32" className="h-4 w-4 fill-current shrink-0" aria-hidden="true">
                <path d="M16 3C8.82 3 3 8.82 3 16c0 2.31.61 4.56 1.77 6.54L3.1 28.9l6.53-1.64A12.92 12.92 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.62c-2.01 0-3.98-.54-5.7-1.56l-.41-.24-3.88.97.98-3.78-.26-.43A10.57 10.57 0 0 1 5.38 16C5.38 10.14 10.14 5.38 16 5.38S26.62 10.14 26.62 16 21.86 26.62 16 26.62zm5.82-7.93c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1.01 1.24-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.87-1.76-2.19-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63 0 1.55 1.13 3.05 1.29 3.26.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.76.24 1.44.21 1.98.13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
              </svg>
              <span>WhatsApp (+91 6282 844 739)</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm">
            {/* Office Address */}
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-[#2D6A4F] shrink-0 mt-1" />
              <div>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2D6A4F]">
                  Office Address
                </span>
                <p className="mt-1 text-sm font-medium leading-relaxed text-[#0F241B]">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </div>

            {/* Phone Numbers & Email */}
            <div className="flex items-start gap-3">
              <Phone className="h-4 w-4 text-[#2D6A4F] shrink-0 mt-1" />
              <div>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2D6A4F] mb-1">
                  Phone / WhatsApp
                </span>
                <div className="flex flex-col space-y-1 text-sm font-medium text-[#0F241B]">
                  <a href="tel:+916282844739" className="hover:text-[#2D6A4F] transition-colors">
                    +91 6282 844 739
                  </a>
                  <a href="tel:+916282844608" className="hover:text-[#2D6A4F] transition-colors">
                    +91 6282 844 608
                  </a>
                  <a href="tel:+919895357800" className="hover:text-[#2D6A4F] transition-colors">
                    +91 9895357800
                  </a>
                  <a href="tel:+917591990999" className="hover:text-[#2D6A4F] transition-colors">
                    +91 7591990999
                  </a>
                </div>
                <div className="mt-2.5 flex items-center gap-2 text-xs sm:text-sm">
                  <Mail className="h-3.5 w-3.5 text-[#2D6A4F] shrink-0" />
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="font-medium text-[#0F241B] hover:text-[#2D6A4F] transition-colors break-all"
                  >
                    {CONTACT_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Subtle Footer Line */}
      <footer className="w-full max-w-4xl mx-auto text-center font-mono text-[11px] text-[#0F241B]/65">
        © 2026 Pathamnumber Dreamland Developers Private Limited • dreamlandsdevelopers.com
      </footer>
    </div>
  );
}
