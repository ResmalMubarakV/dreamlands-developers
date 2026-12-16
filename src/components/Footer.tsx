import { Phone, Mail, MapPin } from "lucide-react";
import { CONTACT_INFO, NAV_LINKS } from "../data/siteData";

export function Footer() {
  return (
    <footer className="bg-[#EBF7F0] border-t border-[#1B4332]/12 text-[#0F241B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10">
          {/* Column 1: Brand & Office */}
          <div className="md:col-span-5 space-y-3.5">
            <div className="flex items-center gap-3">
              <picture className="shrink-0">
                <source srcSet="/Logo-Developers.webp" type="image/webp" />
                <img
                  src="/Logo-Developers.png"
                  alt="Dreamland Developers logo"
                  width={49}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="h-10 sm:h-12 w-auto object-contain shrink-0"
                />
              </picture>
              <div>
                <span className="block font-mono text-[9.5px] font-semibold tracking-[0.26em] uppercase text-[#1B4332] leading-tight">
                  PATHAMNUMBER
                </span>
                <p className="font-serif text-[16px] sm:text-[18px] font-semibold tracking-[0.04em] uppercase text-[#0F241B] leading-tight">
                  DREAMLAND DEVELOPERS
                </p>
              </div>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-[#0F241B]/85">
              75-plot gated residential community and turnkey home construction in Palakkad.
            </p>

            <div className="flex items-start gap-2 text-xs text-[#0F241B]/85 leading-relaxed">
              <MapPin className="h-4 w-4 text-[#1B4332] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{CONTACT_INFO.address}</span>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="md:col-span-3">
            <h2 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#1B4332] mb-3.5">
              Quick Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-medium text-[#0F241B] hover:text-[#1B4332] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact Desk — Tightly Aligned Stack */}
          <div className="md:col-span-4">
            <h2 className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#1B4332] mb-3.5">
              Direct Contact Desk
            </h2>

            <div className="flex flex-col space-y-1.5 text-sm font-medium text-[#0F241B]">
              <div className="flex flex-wrap items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#1B4332] shrink-0" aria-hidden="true" />
                <a
                  href="tel:+916282844739"
                  className="hover:text-[#1B4332] transition-colors"
                >
                  +91 6282 844 739
                </a>
                <a
                  href="https://wa.me/916282844739"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp with +91 6282 844 739"
                  className="inline-flex items-center rounded-full bg-[#FFFFFF] border border-[#1B4332]/25 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#1B4332] hover:bg-[#163828] hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#1B4332] shrink-0" aria-hidden="true" />
                <a
                  href="tel:+916282844608"
                  className="hover:text-[#1B4332] transition-colors"
                >
                  +91 6282 844 608
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#1B4332] shrink-0" aria-hidden="true" />
                <a
                  href="tel:+919895357800"
                  className="hover:text-[#1B4332] transition-colors"
                >
                  +91 9895357800
                </a>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 text-[#1B4332] shrink-0" aria-hidden="true" />
                <a
                  href="tel:+917591990999"
                  className="hover:text-[#1B4332] transition-colors"
                >
                  +91 7591990999
                </a>
              </div>
            </div>

            <div className="mt-2.5 flex items-center gap-2 text-sm">
              <Mail className="h-3.5 w-3.5 text-[#1B4332] shrink-0" aria-hidden="true" />
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="text-[#0F241B] hover:text-[#1B4332] transition-colors break-all"
              >
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 mt-8 border-t border-[#1B4332]/10 text-xs text-[#0F241B]/85 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <span>© 2026 Pathamnumber Dreamland Developers Private Limited. All rights reserved.</span>
          <span className="font-mono text-[11px] font-medium text-[#1B4332]">{CONTACT_INFO.domain}</span>
        </div>
      </div>
    </footer>
  );
}
