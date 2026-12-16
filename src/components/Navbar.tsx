import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, MessageCircle, ArrowUpRight } from "lucide-react";
import { CONTACT_INFO, NAV_LINKS } from "../data/siteData";
import { MagneticButton } from "./MotionPrimitives";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 w-full backdrop-blur-md border-b border-[#1B4332]/10 transition-colors duration-300 ${
          scrolled
            ? "bg-[#E4F3EA]/98 shadow-[0_6px_24px_rgba(15,36,27,0.06)]"
            : "bg-[#EBF7F0]/95"
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-5 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-2 lg:gap-4 xl:gap-6">
          {/* Borderless Logo + Brand Lockup */}
          <a href="#hero" className="group shrink-0 flex items-center gap-2 lg:gap-3 min-h-[44px]">
            <picture className="shrink-0">
              <source srcSet="/Logo-Developers.webp" type="image/webp" />
              <img
                src="/Logo-Developers.png"
                alt="Dreamland Developers logo"
                width={45}
                height={44}
                decoding="sync"
                {...({ fetchpriority: "high" } as Record<string, string>)}
                className="h-8 md:h-9 lg:h-10 xl:h-11 w-auto object-contain shrink-0 transition-transform group-hover:scale-[1.03]"
              />
            </picture>

            <div className="flex flex-col justify-center">
              <span className="block font-mono text-[7.5px] md:text-[8px] lg:text-[9px] xl:text-[10px] font-semibold tracking-[0.2em] lg:tracking-[0.25em] uppercase text-[#1B4332] leading-none">
                PATHAMNUMBER
              </span>
              <span className="block font-serif text-[13px] md:text-[13.5px] lg:text-[16px] xl:text-[20px] font-semibold tracking-[0.02em] lg:tracking-[0.04em] uppercase text-[#0F241B] leading-tight whitespace-nowrap mt-0.5">
                DREAMLAND DEVELOPERS
              </span>
            </div>
          </a>

          {/* Tablet & Desktop Inline Section Links (768px+) */}
          <nav className="hidden md:flex items-center gap-2.5 lg:gap-3.5 xl:gap-7" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap text-[9.5px] lg:text-[10.5px] xl:text-[12px] font-semibold tracking-[0.08em] lg:tracking-[0.11em] xl:tracking-[0.14em] uppercase text-[#0F241B] hover:text-[#1B4332] transition-colors after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-full after:origin-left after:scale-x-0 after:bg-[#1B4332] after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA (768px+) & Mobile Hamburger (< 768px) */}
          <div className="flex items-center shrink-0">
            <div className="hidden md:inline-flex shrink-0">
              <MagneticButton
                href="#contact"
                className="items-center px-3 py-2 text-[10px] lg:px-4 lg:py-2.5 lg:text-[11px] xl:px-5 xl:text-[12px] rounded-full bg-[#163828] hover:bg-[#22523B] text-white font-semibold whitespace-nowrap transition-colors"
              >
                <span className="lg:hidden">Estimate ↗</span>
                <span className="hidden lg:inline">Estimate Your Build ↗</span>
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="flex md:hidden min-h-[44px] min-w-[44px] p-2 rounded-lg text-[#0F241B] hover:bg-[#1B4332]/10 items-center justify-center transition-colors"
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-nav-drawer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer (< 768px Only) */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] md:hidden bg-[#0F241B]/30 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          >
            <motion.aside
              id="mobile-nav-drawer"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="ml-auto flex h-[100dvh] w-full max-w-sm flex-col justify-between bg-[#EBF7F0] border-l border-[#1B4332]/15 p-6 shadow-2xl"
              aria-label="Mobile navigation drawer"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-[#1B4332]/15">
                  <div className="flex items-center gap-3">
                    <picture className="shrink-0">
                      <source srcSet="/Logo-Developers.webp" type="image/webp" />
                      <img
                        src="/Logo-Developers.png"
                        alt="Dreamland Developers logo"
                        width={37}
                        height={36}
                        loading="lazy"
                        decoding="async"
                        className="h-9 w-auto object-contain shrink-0"
                      />
                    </picture>
                    <div>
                      <span className="block font-mono text-[8.5px] font-semibold tracking-[0.22em] uppercase text-[#1B4332] leading-none">
                        PATHAMNUMBER
                      </span>
                      <span className="block font-serif text-[14px] font-semibold tracking-[0.03em] uppercase text-[#0F241B] mt-0.5">
                        DREAMLAND DEVELOPERS
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    className="h-10 w-10 rounded-lg border border-[#1B4332]/15 bg-[#FFFFFF] flex items-center justify-center text-[#0F241B]"
                    aria-label="Close navigation menu"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <nav className="mt-8 space-y-4" aria-label="Mobile">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="block py-2 font-serif text-2xl font-medium text-[#0F241B] border-b border-[#1B4332]/10 hover:text-[#1B4332]"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="space-y-3 pt-6 border-t border-[#1B4332]/15">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#163828] px-5 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-[#22523B]"
                >
                  Estimate Your Build
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={CONTACT_INFO.whatsappBase}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#1B4332]/20 bg-[#FFFFFF] px-5 py-3 text-xs font-semibold text-[#0F241B]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1B4332]" aria-hidden="true" />
                  WhatsApp Desk (+91 6282 844 739)
                </a>
                <p className="font-mono text-[10px] leading-relaxed text-[#0F241B]/85 pt-1">
                  {CONTACT_INFO.address}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
