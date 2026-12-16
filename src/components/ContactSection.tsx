import { FormEvent, useEffect, useState } from "react";
import { MapPin, Phone, Mail, MessageSquareShare } from "lucide-react";
import { CONTACT_INFO } from "../data/siteData";
import { MagneticButton, SplitLineHeading } from "./MotionPrimitives";

interface ContactSectionProps {
  selectedInterest: string;
}

interface FormState {
  name: string;
  phone: string;
  interest: string;
  sizeOrBudget: string;
  notes: string;
}

const INTEREST_OPTIONS = [
  "Gated Community Plot (75 Plots)",
  "Gated Plot + Turnkey Home Construction",
  "Turnkey Residential Home Construction",
  "Site Visit & Loan Assistance (Up to 90%)",
];

export function ContactSection({ selectedInterest }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    interest: selectedInterest || INTEREST_OPTIONS[0],
    sizeOrBudget: "",
    notes: "",
  });
  const [generatedLink, setGeneratedLink] = useState<string | null>(null);

  useEffect(() => {
    if (selectedInterest) {
      setForm((prev) => ({ ...prev, interest: selectedInterest }));
    }
  }, [selectedInterest]);

  const buildWhatsAppUrl = (state: FormState) => {
    const message = [
      `Hello ${CONTACT_INFO.company},`,
      "I would like to enquire about:",
      "",
      `• Name: ${state.name.trim() || "Not specified"}`,
      `• Phone: ${state.phone.trim() || "Not specified"}`,
      `• Preferred Plot / Interest: ${state.interest}`,
      `• Plot Size / Budget: ${state.sizeOrBudget.trim() || "To be discussed"}`,
      `• Notes: ${state.notes.trim() || "None"}`,
    ].join("\n");

    return `https://wa.me/916282844739?text=${encodeURIComponent(message)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppUrl(form);
    setGeneratedLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="py-[clamp(2.5rem,6vw,6rem)] biophilic-aura-sage text-[#0F241B]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Palakkad Office & Tightly Aligned Contact Stack */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#1B4332]">
                05 / Contact &amp; Direct WhatsApp Desk
              </span>
              <SplitLineHeading
                as="h2"
                lines={["Visit Our Office or", "Chat Directly on WhatsApp."]}
                className="font-serif text-[clamp(1.6rem,3.5vw,2.85rem)] font-medium leading-[1.15] text-[#0F241B]"
              />
              <p className="text-[clamp(0.95rem,1.05vw,1.1rem)] leading-relaxed text-[#0F241B]/85">
                Connect with{" "}
                <strong className="font-semibold text-[#0F241B]">{CONTACT_INFO.company}</strong>{" "}
                for plot visits, loan guidance, and home construction enquiries.
              </p>
            </div>

            <div className="rounded-xl sm:rounded-2xl border border-[#1B4332]/12 bg-[#FFFFFF] p-5 sm:p-6 space-y-4 shadow-[0_12px_34px_-18px_rgba(15,36,27,0.08)]">
              <div>
                <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1B4332]">
                  Company Name
                </span>
                <p className="mt-1 font-serif text-base font-semibold text-[#0F241B]">
                  {CONTACT_INFO.company}
                </p>
              </div>

              <div className="flex items-start gap-3 pt-3.5 border-t border-[#1B4332]/12">
                <MapPin className="h-4 w-4 text-[#1B4332] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1B4332]">
                    Office Address
                  </span>
                  <p className="mt-1 text-sm font-medium text-[#0F241B]">
                    {CONTACT_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 pt-3.5 border-t border-[#1B4332]/12">
                <Phone className="h-4 w-4 text-[#1B4332] shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#1B4332] mb-1.5">
                    Phone / WhatsApp Desk
                  </span>
                  <div className="flex flex-col space-y-1.5 text-sm font-medium text-[#0F241B]">
                    <div className="flex flex-wrap items-center gap-2">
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
                        className="inline-flex items-center rounded-full bg-[#EBF7F0] border border-[#1B4332]/25 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#1B4332] hover:bg-[#163828] hover:text-white transition-colors"
                      >
                        WhatsApp
                      </a>
                    </div>
                    <a
                      href="tel:+916282844608"
                      className="hover:text-[#1B4332] transition-colors"
                    >
                      +91 6282 844 608
                    </a>
                    <a
                      href="tel:+919895357800"
                      className="hover:text-[#1B4332] transition-colors"
                    >
                      +91 9895357800
                    </a>
                    <a
                      href="tel:+917591990999"
                      className="hover:text-[#1B4332] transition-colors"
                    >
                      +91 7591990999
                    </a>
                  </div>

                  <div className="mt-2.5 inline-flex items-center gap-2 text-sm">
                    <Mail className="h-3.5 w-3.5 text-[#1B4332] shrink-0" aria-hidden="true" />
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="font-medium text-[#0F241B] hover:text-[#1B4332] transition-colors break-all"
                    >
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Direct WhatsApp Enquiry Form Locked to +91 6282 844 739 */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-xl sm:rounded-2xl border border-[#1B4332]/12 bg-[#FFFFFF] p-5 sm:p-6 lg:p-8 space-y-5 shadow-[0_12px_34px_-18px_rgba(15,36,27,0.08)]"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#1B4332]/12">
                <div>
                  <h3 className="font-serif text-2xl font-medium text-[#0F241B]">
                    Plot &amp; Home Construction Enquiry
                  </h3>
                  <p className="text-xs text-[#0F241B]/80">
                    Sends directly to +91 6282 844 739 on WhatsApp
                  </p>
                </div>
                <MessageSquareShare className="h-5 w-5 text-[#1B4332]" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#0F241B]/80 mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-[#1B4332]/15 bg-[#F4FAF6] px-4 py-2.5 text-sm text-[#0F241B] placeholder:text-[#0F241B]/40 focus:border-[#2D6A4F] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#0F241B]/80 mb-1.5"
                  >
                    Phone *
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-xl border border-[#1B4332]/15 bg-[#F4FAF6] px-4 py-2.5 text-sm text-[#0F241B] placeholder:text-[#0F241B]/40 focus:border-[#2D6A4F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-interest"
                    className="block font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#0F241B]/80 mb-1.5"
                  >
                    Preferred Plot / Interest
                  </label>
                  <select
                    id="enquiry-interest"
                    value={form.interest}
                    onChange={(e) => setForm({ ...form, interest: e.target.value })}
                    className="w-full rounded-xl border border-[#1B4332]/15 bg-[#F4FAF6] px-4 py-2.5 text-sm text-[#0F241B] focus:border-[#2D6A4F] focus:outline-none"
                  >
                    {INTEREST_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-size"
                    className="block font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#0F241B]/80 mb-1.5"
                  >
                    Approximate Budget or Plot Size
                  </label>
                  <input
                    id="enquiry-size"
                    type="text"
                    value={form.sizeOrBudget}
                    onChange={(e) => setForm({ ...form, sizeOrBudget: e.target.value })}
                    placeholder="e.g., 6 Cents or 1800 Sqft Home"
                    className="w-full rounded-xl border border-[#1B4332]/15 bg-[#F4FAF6] px-4 py-2.5 text-sm text-[#0F241B] placeholder:text-[#0F241B]/40 focus:border-[#2D6A4F] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-notes"
                  className="block font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#0F241B]/80 mb-1.5"
                >
                  Notes
                </label>
                <textarea
                  id="enquiry-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Preferred site visit date, loan requirement, or home construction questions..."
                  className="w-full rounded-xl border border-[#1B4332]/15 bg-[#F4FAF6] px-4 py-2.5 text-sm text-[#0F241B] placeholder:text-[#0F241B]/40 focus:border-[#2D6A4F] focus:outline-none resize-none"
                />
              </div>

              <MagneticButton
                type="submit"
                className="w-full min-h-[44px] rounded-full bg-[#163828] px-6 py-3.5 text-xs sm:text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#22523B]"
              >
                Send Enquiry via WhatsApp ↗
              </MagneticButton>

              {generatedLink && (
                <div className="rounded-xl border border-[#2D6A4F]/30 bg-[#EBF7F0] px-4 py-3 text-xs text-[#0F241B] flex flex-wrap items-center justify-between gap-2">
                  <span>WhatsApp enquiry prepared for +91 6282 844 739.</span>
                  <a
                    href={generatedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono font-semibold text-[#1B4332] underline decoration-[#1B4332] underline-offset-4"
                  >
                    Open WhatsApp Chat
                  </a>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
