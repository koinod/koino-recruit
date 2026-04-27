import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div className="absolute inset-0 bg-grid opacity-60" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(245,158,11,0.6), rgba(245,158,11,0))",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-24 sm:pt-32">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/5 px-3 py-1 text-xs font-medium text-gold-soft">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          Now recruiting Life &amp; Health agents nationwide
        </div>
        <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Build a <span className="text-gold-soft">7-figure book of business</span>
          <br className="hidden sm:block" />
          &mdash; without the IMO BS.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">
          Carrier-direct contracts. Streetlevel comps. Vested overrides. The tech stack
          your old upline couldn&apos;t build. Real leads. Real training. Real ownership.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link href="#apply" className="btn-gold glow-gold">
            Apply to join the team &rarr;
          </Link>
          <Link href="#stack" className="btn-ghost">
            See what you get
          </Link>
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-muted">
          <span className="flex items-center gap-2">
            <Check /> No quotas. No noncompete games.
          </span>
          <span className="flex items-center gap-2">
            <Check /> Daily lead flow from vetted vendors.
          </span>
          <span className="flex items-center gap-2">
            <Check /> 1-on-1 onboarding in week one.
          </span>
        </div>
      </div>
    </section>
  );
}

function Check() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      className="text-ok"
    >
      <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
