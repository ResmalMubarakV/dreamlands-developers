export function FloatingWhatsAppButton() {
  return (
    <a
      href="https://wa.me/916282844739?text=Hello%20Dreamland%20Developers%2C%20I%20would%20like%20to%20enquire%20about%20plots%20and%20home%20construction."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Dreamland Developers"
      className="fixed bottom-16 right-4 sm:bottom-14 sm:right-7 z-50 bg-[#1FA855] hover:bg-[#198F47] text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-[0_10px_25px_rgba(31,168,85,0.35)] flex items-center gap-2 transition-transform hover:scale-105"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-5 w-5 fill-current shrink-0"
        aria-hidden="true"
      >
        <path d="M16 3C8.82 3 3 8.82 3 16c0 2.31.61 4.56 1.77 6.54L3.1 28.9l6.53-1.64A12.92 12.92 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.62c-2.01 0-3.98-.54-5.7-1.56l-.41-.24-3.88.97.98-3.78-.26-.43A10.57 10.57 0 0 1 5.38 16C5.38 10.14 10.14 5.38 16 5.38S26.62 10.14 26.62 16 21.86 26.62 16 26.62zm5.82-7.93c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.71.16-.21.32-.82 1.03-1.01 1.24-.18.21-.37.24-.69.08-.32-.16-1.34-.49-2.55-1.57-.94-.84-1.58-1.87-1.76-2.19-.18-.32-.02-.49.14-.65.14-.14.32-.37.48-.55.16-.18.21-.32.32-.53.11-.21.05-.4-.03-.55-.08-.16-.71-1.71-.98-2.34-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.55.08-.84.4-.29.32-1.1 1.08-1.1 2.63 0 1.55 1.13 3.05 1.29 3.26.16.21 2.22 3.39 5.38 4.75.75.32 1.34.52 1.8.66.76.24 1.44.21 1.98.13.61-.09 1.88-.77 2.14-1.51.26-.74.26-1.38.18-1.51-.08-.13-.29-.21-.61-.37z" />
      </svg>
      <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
        Chat on WhatsApp
      </span>
    </a>
  );
}
