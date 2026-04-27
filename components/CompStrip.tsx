const items = [
  {
    k: "Carrier-direct contracts",
    v: "You own the contract. Not the upline. Releases granted in writing.",
  },
  {
    k: "Streetlevel comps",
    v: "Top-of-the-grid carrier comp from day one — no levels-to-earn games.",
  },
  {
    k: "Vested overrides",
    v: "Build a downline, you keep the override even if you ever leave.",
  },
];

export function CompStrip() {
  return (
    <section className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((i) => (
            <div
              key={i.k}
              className="rounded-xl border-l-4 border-gold bg-card p-6"
            >
              <div className="font-display text-lg font-bold text-ink">
                {i.k}
              </div>
              <div className="mt-2 text-sm text-muted">{i.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
