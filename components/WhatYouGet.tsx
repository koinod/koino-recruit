const items = [
  {
    title: "The tech stack",
    badge: "KOINO Insurance OS",
    body: "Pipeline, deals, P&L, leaderboard, vault, follow-ups, analytics — all in one app. AI lead routing, follow-up generation, and call coaching pulled from your transcripts. Mobile-first because you live in the field.",
    bullets: [
      "Real-time deal tracking across your downline",
      "AI follow-up drafts after every call",
      "Carrier comp grids — commission auto-calculated",
      "Document vault: W9, E&O, license certs, contracts",
    ],
  },
  {
    title: "The lead flow",
    badge: "Vetted vendors",
    body: "Aged FEX, fresh exclusive, vet leads, referral pipelines. We've already done the vendor diligence. You get assigned leads daily — no more $40 dialing for a maybe.",
    bullets: [
      "Multiple vendor relationships, not one-source risk",
      "Lead source tracked per deal — see what works",
      "Reassign cold leads to the closer who&apos;ll work them",
      "Sheets / webhook / Zapier sync for your own sources",
    ],
  },
  {
    title: "The training",
    badge: "1:1 + recordings",
    body: "Direct mentorship in week one. Full library of objection handlers, presentation decks, and call recordings. Group call every week. Slack-style team chat where the close happens in real time.",
    bullets: [
      "Personal onboarding 1-on-1 with the owner",
      "Searchable transcript library of winning calls",
      "Weekly group call — bring your stuck deals",
      "Anti-guru. No upsell. No paid course inside the agency.",
    ],
  },
];

export function WhatYouGet() {
  return (
    <section id="stack" className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          What you actually get
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Three things every IMO promises and most don&apos;t deliver. Here&apos;s
          how it works here.
        </p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((it) => (
            <div key={it.title} className="card flex flex-col">
              <span className="pill mb-4 self-start border-gold/40 text-gold-soft">
                {it.badge}
              </span>
              <h3 className="font-display text-xl font-bold text-ink">
                {it.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{it.body}</p>
              <ul className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm text-ink/90">
                {it.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5">
                    <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gold" />
                    <span dangerouslySetInnerHTML={{ __html: b }} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
