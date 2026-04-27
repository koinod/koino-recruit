import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { WhatYouGet } from "@/components/WhatYouGet";
import { WhoFor } from "@/components/WhoFor";
import { CompStrip } from "@/components/CompStrip";
import { FAQ } from "@/components/FAQ";
import { ApplyForm } from "@/components/ApplyForm";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main>
      <Nav />
      <Hero />
      <TrustStrip />
      <WhatYouGet />
      <WhoFor />
      <CompStrip />
      <FAQ />
      <ApplyForm />
      <Footer />
    </main>
  );
}
