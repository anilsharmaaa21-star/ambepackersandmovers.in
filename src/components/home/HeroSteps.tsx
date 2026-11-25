"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { steps } from "@/data/home";

const NAMES = ["one", "two", "three", "four"];
const IMAGES = [
  { src: "/images/living-room-boxes.webp", alt: "Living room with packed cartons ready for the survey" },
  { src: "/images/labelled-moving-boxes.webp", alt: "Cartons labelled room by room for a planned move" },
  { src: "/images/hero-movers-loading.webp", alt: "Movers loading packed cartons into a truck" },
  { src: "/images/family-unpacking.webp", alt: "A couple unpacking cartons in their new home" },
];

/** "/01 Step one" card in the hero: cycles through the 4 moving steps. */
export function HeroSteps() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % steps.length), 4500);
    return () => window.clearInterval(t);
  }, [paused]);

  const s = steps[i];
  return (
    <div
      className="glass-white flex w-full max-w-[430px] items-stretch gap-4 rounded-[24px] p-3 pl-5"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="How your move works"
    >
      <div className="flex min-w-0 flex-1 flex-col justify-between py-1.5" aria-live={paused ? "polite" : "off"}>
        <p className="flex items-baseline gap-2 text-navy-900">
          <span className="font-heading text-[1.7rem] leading-none font-light tracking-tight">/0{i + 1}</span>
          <span className="text-sm text-muted">Step {NAMES[i]}</span>
        </p>
        <p key={i} className="anim-in mt-2 text-[0.84rem] leading-snug text-muted">
          <b className="font-semibold text-navy-900">{s.title}.</b> {s.text}
        </p>
        <div className="mt-3 flex gap-1.5" role="tablist" aria-label="Choose a step">
          {steps.map((st, n) => (
            <button
              key={st.title}
              type="button"
              role="tab"
              aria-selected={n === i}
              aria-label={`Step ${n + 1}: ${st.title}`}
              onClick={() => setI(n)}
              className={`h-1.5 rounded-full transition-all duration-500 ${n === i ? "w-6 bg-brand-600" : "w-1.5 bg-navy-900/20 hover:bg-navy-900/40"}`}
            />
          ))}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setI((n) => (n + 1) % steps.length)}
        className="group relative aspect-[4/3.4] w-[132px] shrink-0 overflow-hidden rounded-[18px]"
        aria-label="Next step"
      >
        {IMAGES.map((im, n) => (
          <Image
            key={im.src}
            src={im.src}
            alt={n === i ? im.alt : ""}
            fill
            sizes="132px"
            className={`object-cover transition duration-700 ${n === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}
          />
        ))}
        <span className="absolute inset-0 grid place-items-center bg-navy-950/10">
          <span className="grid size-10 place-items-center rounded-full bg-white/85 text-navy-900 backdrop-blur transition duration-300 group-hover:rotate-45 group-hover:bg-white">
            <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </span>
      </button>
    </div>
  );
}
