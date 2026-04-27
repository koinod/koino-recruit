import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const steps = [
  {
    n: "01",
    t: "Contract review on a 15-min call",
    d: "We&apos;ll send a calendar link within 24 hours. Review the carrier-direct contract structure, comp grid, and lead vendor options. No-pressure walk-through.",
  },
  {
    n: "02",
    t: "License verification + carrier appointments started",
    d: "Already licensed: we run NIPR, kick off appointments same day. Unlicensed: we point you at the fastest pre-licensing course and reimburse the state exam fee on first issue-paid policy.",
  },
  {
    n: "03",
    t: "Platform login + lead flow turned on",
    d: "Your KOINO Insurance OS account goes live. Pipeline, deals, vault, follow-ups — all of it. First batch of leads gets assigned. Mobile-ready, because you live in the field.",
  },
  {
    n: "04",
    t: "First-week onboarding 1:1",
    d: "Direct mentorship call. Walk through your pipeline, listen to a winning recorded call, role-play one objection, set your week-one production target.",
  },
];

export default function WelcomePage() {
  const calendly =
    process.env.NEXT_PUBLIC_CALENDLY_URL ||
    "https://calendly.com/ianmeeks/intro";
  return (
    <main>
      <Nav />
      <section className="border-b border-line">
        <div className="mx-auto max-w-3xl px-6 pb-20 pt-24">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-ok/30 bg-ok/10 px-3 py-1 text-xs font-semibold text-ok">
            <span className="h-1.5 w-1.5 rounded-full bg-ok" />
            Application received
          </div>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">
            You&apos;re in. <span className="text-gold-soft">Here&apos;s what happens next.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted">
            Confirmation email is on the way. Expect a personal reply within 24
            hours — usually faster. While you wait, grab a calendar slot below.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={calendly}
              target="_blank"
              rel="noreferrer"
              className="btn-gold"
            >
              Book the 15-min intro call →
            </a>
            <Link href="/" className="btn-ghost">
              Back to home
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-card/30">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <h2 className="font-display text-2xl font-bold tracking-tight">
            The 4-step onboarding
          </h2>
          <ol className="mt-10 space-y-6">
            {steps.map((s) => (
              <li key={s.n} className="card flex gap-5">
                <div className="font-display text-3xl font-extrabold text-gold">
                  {s.n}
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">
                    {s.t}
                  </h3>
                  <p
                    className="mt-2 text-sm leading-relaxed text-muted"
                    dangerouslySetInnerHTML={{ __html: s.d }}
                  />
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Footer />
    </main>
  );
}
