const logos = [
  "Feeld",
  "Bumble",
  "Weewoo",
  "AppNation",
  "Almus",
  "Impala Studios",
  "HUBX",
];

export function TrustedBy() {
  return (
    <section
      className="bg-slate-950 py-12 text-slate-200 md:py-16"
      aria-label="Trusted by section"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
          Trusted by 15,000+ apps and the world's largest app publishers
        </p>

        <div className="mt-6 grid grid-cols-2 items-center justify-items-center gap-4 text-sm text-slate-400 sm:grid-cols-3 md:mt-8 md:grid-cols-4 lg:grid-cols-7">
          {logos.map((logo) => (
            <div
              key={logo}
              className="flex h-10 w-full max-w-[140px] items-center justify-center rounded-xl border border-white/5 bg-white/5 text-xs font-medium uppercase tracking-wide text-slate-300 backdrop-blur-sm grayscale"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustedBy;
