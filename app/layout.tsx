import type { Metadata } from "next";
import "./globals.css";

const ORG = process.env.NEXT_PUBLIC_ORG_NAME || "Koino Capital Insurance";

export const metadata: Metadata = {
  title: `${ORG} — Join the Team`,
  description:
    "Carrier-direct contracts. Streetlevel comps. Vested overrides. Build a 7-figure book of business — without the IMO BS.",
  openGraph: {
    title: `${ORG} — Join the Team`,
    description:
      "Carrier-direct contracts. Streetlevel comps. Vested overrides.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-base text-ink antialiased">{children}</body>
    </html>
  );
}
