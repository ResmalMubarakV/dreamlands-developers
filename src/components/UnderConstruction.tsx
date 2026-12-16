export function UnderConstruction() {
  return (
    <main
      className="min-h-[100dvh] w-full flex flex-col items-center justify-center px-5 py-10 text-center text-[#0F241B] overflow-x-hidden"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage:
          "radial-gradient(circle at 50% 35%, rgba(235, 247, 240, 0.95), transparent 62%), radial-gradient(circle at 80% 80%, rgba(235, 247, 240, 0.65), transparent 55%)",
      }}
    >
      <div className="w-full max-w-lg mx-auto flex flex-col items-center">
        <picture>
          <source srcSet="/Logo-Developers.webp" type="image/webp" />
          <img
            src="/Logo-Developers.png"
            alt="Pathamnumber Dreamland Developers Private Limited"
            width={81}
            height={80}
            decoding="sync"
            {...({ fetchpriority: "high" } as Record<string, string>)}
            className="h-16 sm:h-20 w-auto object-contain"
          />
        </picture>

        <div className="mt-6 flex flex-col items-center">
          <span className="font-mono text-[10px] sm:text-[11px] font-semibold tracking-[0.28em] uppercase text-[#1B4332] leading-none">
            PATHAMNUMBER
          </span>
          <h1 className="mt-1.5 font-serif text-[clamp(1.5rem,3.4vw,2.35rem)] font-semibold tracking-[0.04em] uppercase text-[#0F241B] leading-tight">
            DREAMLAND DEVELOPERS
          </h1>
          <span className="mt-1 font-mono text-[10px] sm:text-[11px] font-medium tracking-[0.22em] uppercase text-[#1B4332]/90 leading-none">
            PRIVATE LIMITED
          </span>
        </div>

        <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#1B4332]/15 bg-[#EBF7F0] px-4 py-1.5 font-mono text-[10.5px] font-semibold tracking-[0.2em] uppercase text-[#1B4332]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1B4332] animate-pulse" aria-hidden="true" />
          <span>UNDER PROCESS</span>
        </div>

        <p className="mt-5 max-w-md font-sans text-[clamp(0.95rem,1.2vw,1.08rem)] leading-relaxed text-[#0F241B]/85">
          Our website is currently under process and will be launching soon.
        </p>
      </div>
    </main>
  );
}
