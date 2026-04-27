import Link from "next/link";

export function Nav() {
  const org = process.env.NEXT_PUBLIC_ORG_NAME || "Koino Capital Insurance";
  return (
    <nav className="sticky top-0 z-40 border-b border-line/80 bg-base/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-gold font-display font-bold text-black">
            K
          </span>
          <span className="font-display text-base font-bold text-ink">
            {org}
          </span>
        </Link>
        <div className="hidden items-center gap-8 text-sm text-muted sm:flex">
          <a href="#stack" className="transition hover:text-gold">
            Platform
          </a>
          <a href="#apply" className="transition hover:text-gold">
            Apply
          </a>
        </div>
        <Link href="#apply" className="btn-primary text-xs sm:text-sm">
          Apply
        </Link>
      </div>
    </nav>
  );
}
