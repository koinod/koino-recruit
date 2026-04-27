export function Footer() {
  const org = process.env.NEXT_PUBLIC_ORG_NAME || "Koino Capital Insurance";
  const owner = process.env.NEXT_PUBLIC_OWNER_NAME || "Ian Meeks";
  return (
    <footer className="border-t border-line bg-base">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="font-display text-lg font-bold text-ink">{org}</div>
          <div className="mt-1 text-sm text-muted">
            Run by {owner}. Built for agents.
          </div>
        </div>
        <div className="flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
          <a href="mailto:careers@koinocapital.com" className="hover:text-gold">
            careers@koinocapital.com
          </a>
          <a href="#apply" className="hover:text-gold">
            Apply
          </a>
          <a href="#stack" className="hover:text-gold">
            Platform
          </a>
        </div>
      </div>
      <div className="border-t border-line py-5 text-center text-xs text-muted">
        &copy; {new Date().getFullYear()} {org}. All rights reserved. Insurance
        licensing varies by state — we&apos;ll help you sort it.
      </div>
    </footer>
  );
}
