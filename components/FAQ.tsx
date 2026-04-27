"use client";
import { useState } from "react";

const faqs = [
  {
    q: "Do I need to be licensed already?",
    a: "Preferred but not required. If you&apos;re unlicensed we&apos;ll point you at the fastest pre-licensing course (~$50-200) and reimburse the state exam fee once you write your first issue-paid policy. Most career-changers are appointed within 30-45 days.",
  },
  {
    q: "Are there quotas or production minimums?",
    a: "No quotas. No &ldquo;you must write 5 apps a week or you&apos;re out.&rdquo; If you&apos;re not producing we&apos;ll have a real conversation about what&apos;s blocking you, not threaten you with chargebacks.",
  },
  {
    q: "How much do leads cost?",
    a: "Depends on the vendor and the freshness. Aged FEX leads run $1-5 each, fresh exclusive runs $25-50. We pass through cost — no markup. New agents get a starter pack of leads on the house in week one.",
  },
  {
    q: "What if I leave — do I get released?",
    a: "Yes. Release in writing within 6 months on most carriers, sometimes faster. We&apos;d rather you stay because the comp and tech are best-in-class, not because we&apos;re holding your contracts hostage.",
  },
  {
    q: "What does training actually look like?",
    a: "Week one: 1:1 onboarding call with the owner, platform walkthrough, first leads assigned, ride-along on a recorded call. Ongoing: weekly group call, searchable library of winning calls and objection handlers, Slack-style team chat.",
  },
  {
    q: "What&apos;s the catch?",
    a: "We&apos;re a new agency. The catch is you&apos;re early. Comp is high because we&apos;re building reputation. Tech is custom because we&apos;re writing it. If you want a 20-year track record, this isn&apos;t it. If you want a seat at the table while it&apos;s being built — apply.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="border-b border-line bg-card/20">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
          Honest answers
        </h2>
        <p className="mt-3 text-muted">
          The questions every agent has and most recruiters dodge.
        </p>
        <div className="mt-10 divide-y divide-line rounded-xl border border-line bg-base">
          {faqs.map((f, idx) => {
            const isOpen = open === idx;
            return (
              <button
                key={f.q}
                onClick={() => setOpen(isOpen ? null : idx)}
                className="flex w-full flex-col px-6 py-5 text-left transition hover:bg-card/60"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="font-semibold text-ink">{f.q}</span>
                  <span
                    className={`text-gold transition ${
                      isOpen ? "rotate-45" : ""
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </span>
                {isOpen && (
                  <span
                    className="mt-3 text-sm leading-relaxed text-muted"
                    dangerouslySetInnerHTML={{ __html: f.a }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
