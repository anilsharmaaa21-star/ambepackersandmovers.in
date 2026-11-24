import type { Metadata } from "next";
import { Hero, StatsBand, TrustStrip } from "@/components/home/Hero";
import { About, Features, Process, Services, WhyChoose } from "@/components/home/Sections";
import { Faq, Gallery, ServiceAreas, Testimonials } from "@/components/home/Sections2";
import { faqs } from "@/data/home";
import { site } from "@/data/site";
import { homeSchema, JsonLd } from "@/lib/schema";

export const metadata: Metadata = {
  title: { absolute: `Packers and Movers in Delhi, Gurugram & Greater Noida | ${site.name}` },
  description:
    "Ambe Packers and Movers: 11 branches across Delhi, Gurugram and Greater Noida. Safe, insured house shifting, office relocation, car and bike transport, and storage. Free survey and written quote.",
  alternates: { canonical: "/" },
  openGraph: {
    url: "/",
    title: `Packers and Movers in Delhi NCR | ${site.name}`,
    description: "Insured home, office and vehicle shifting with 11 local branches in Delhi, Gurugram and Greater Noida.",
    images: [{ url: "/images/hero-movers-loading.webp", width: 1600, height: 725, alt: site.name }],
  },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeSchema(faqs)} />
      <Hero />
      <StatsBand />
      <TrustStrip />
      <Features />
      <About />
      <Services />
      <WhyChoose />
      <Process />
      <Testimonials />
      <Gallery />
      <ServiceAreas />
      <Faq />
    </>
  );
}
