const fits = [
  {
    title: "Licensed L&H agents",
    body: "You have a Life & Health license and you're tired of an upline that takes 60% of your override and gives you a CRM from 2014.",
  },
  {
    title: "Stuck in an old IMO",
    body: "You&apos;re selling, you&apos;re writing, but the comp grid never improves and the lead vendor is the owner&apos;s cousin. There&apos;s a way out.",
  },
  {
    title: "Career-changers",
    body: "Sales background, willing to get licensed in 30-45 days. We&apos;ll point you at the cheapest study path and reimburse the exam fee on first issue paid.",
  },
];

const notFor = [
  "Side-hustlers looking for passive income",
  "Anyone who wants to multi-level under three uplines",
  "Folks who won&apos;t pick up the phone",
];

export function WhoFor() {
  return (
    <section className="border-b border-line bg-card/30">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Who this is for
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {fits.map((f) => (
            <div key={f.title} className="card">
              <h3 className="font-display text-lg font-bold text-gold-soft">
                {f.title}
              </h3>
              <p
                className="mt-3 text-sm leading-relaxed text-muted"
                dangerouslySetInnerHTML={{ __html: f.body }}
              />
            </div>
          ))}
        </div>
        <div className="mt-12 rounded-xl border border-line bg-base p-6">
          <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-bad">
            Who this isn&apos;t for
          </p>
          <ul className="grid gap-2 text-sm text-muted sm:grid-cols-3">
            {notFor.map((n) => (
              <li key={n} className="flex gap-2.5">
                <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-bad/70" />
                <span dangerouslySetInnerHTML={{ __html: n }} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
