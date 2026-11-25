import type { Metadata } from "next";
import { Hero, StatsBand, TrustStrip } from "@/components/home/Hero";
import { About, Features, Process, Services, WhyChoose } from "@/components/home/Sections";
import { Faq, Gallery, ServiceAreas, Testimonials } from "@/components/home/Sections2";
import { faqs } from "@/data/home";
import { site } from "@/data/site";
import { homeSchema, JsonLd } from "@/lib/schema";
import { social } from "@/lib/social";

export const metadata: Metadata = {
  title: { absolute: `Packers and Movers in Delhi NCR | ${site.name}` },
  description:
    "Ambe Packers and Movers: 16 branches in Delhi, Gurugram, Greater Noida and Hisar. House, office, car and bike shifting with a free survey and a written quote.",
  alternates: { canonical: "/" },
  ...social({
    url: "/",
    title: `Packers and Movers in Delhi NCR | ${site.name}`,
    description: "Insured home, office and vehicle shifting with 16 local branches in Delhi, Gurugram, Greater Noida and Hisar.",
  }),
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
