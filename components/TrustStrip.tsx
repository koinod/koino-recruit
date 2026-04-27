const carriers = [
  "Transamerica",
  "ETHOS",
  "F&G",
  "Mutual of Omaha",
  "Americo",
  "Foresters",
];

export function TrustStrip() {
  return (
    <section className="border-b border-line bg-card/40">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">
          Carrier appointments included
        </p>
        <div className="grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-3 md:grid-cols-6">
          {carriers.map((c) => (
            <div
              key={c}
              className="flex items-center justify-center rounded-md border border-line/70 bg-base/50 px-4 py-3 text-center text-sm font-semibold tracking-wide text-ink/80"
            >
              {c}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
