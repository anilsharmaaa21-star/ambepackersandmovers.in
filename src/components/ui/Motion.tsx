"use client";

import { useEffect, useRef } from "react";

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const inViewport = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.top < window.innerHeight && r.bottom > 0;
};

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const MOVES: Record<string, Keyframe[]> = {
  up: [{ translate: "0 22px" }, { translate: "0 0" }],
  left: [{ translate: "-28px 0" }, { translate: "0 0" }],
  right: [{ translate: "28px 0" }, { translate: "0 0" }],
  zoom: [{ scale: "0.94" }, { scale: "1" }],
};

/** Plays the entrance for one element. Opacity holds at 1 afterwards; the movement does not, so hover effects still work. */
function reveal(el: HTMLElement) {
  const d = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
  const opts = { duration: 800, delay: d, easing: EASE };
  el.animate([{ opacity: 0 }, { opacity: 1 }], { ...opts, fill: "both" });
  el.animate(MOVES[el.dataset.reveal || "up"] ?? MOVES.up, { ...opts, fill: "backwards" });
  el.querySelectorAll<HTMLElement>(".eyebrow").forEach((e) =>
    e.animate([{ scale: "0 1" }, { scale: "1 1" }], { ...opts, duration: 900, delay: d + 250, fill: "backwards", pseudoElement: "::before" }),
  );
}

/** Keeps an element visible without animating it (it was already on screen at load). */
const show = (el: HTMLElement) => el.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 1, fill: "forwards" });

/**
 * Scroll reveal for every `[data-reveal]` element on the site (one observer, no animation library).
 * It never changes element attributes, so it cannot disturb React hydration: hiding comes from one
 * injected <style>, and showing uses the Web Animations API. Elements already on screen at load stay
 * visible (no flash); the rest fade in as they scroll into view, including on pages reached by client
 * navigation. Without JavaScript, or with "reduce motion" on, nothing is hidden.
 */
export function RevealObserver() {
  useEffect(() => {
    if (reducedMotion() || !("animate" in Element.prototype)) return;
    const seen = new WeakSet<Element>();
    const pending = new Set<HTMLElement>();
    const done = (el: HTMLElement) => {
      pending.delete(el);
      io.unobserve(el);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          done(e.target as HTMLElement);
          reveal(e.target as HTMLElement);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    // Anything the visitor jumped past (anchor link, scrollbar drag, restored scroll) is shown at once,
    // so content above the screen is never left invisible.
    const showPassed = () => {
      for (const el of pending) {
        if (el.getBoundingClientRect().bottom <= 0) {
          done(el);
          show(el);
        }
      }
    };
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        showPassed();
      });
    };

    const scan = (scope: ParentNode, firstPaint: boolean) => {
      const els = [
        ...(scope instanceof HTMLElement && scope.matches("[data-reveal]") ? [scope] : []),
        ...scope.querySelectorAll<HTMLElement>("[data-reveal]"),
      ];
      for (const el of els) {
        if (seen.has(el)) continue;
        seen.add(el);
        if (firstPaint && inViewport(el)) {
          show(el);
          continue;
        }
        pending.add(el);
        io.observe(el);
      }
      showPassed();
    };

    // Mark what is visible, then switch hiding on, in the same task (no repaint in between).
    scan(document, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    const style = document.createElement("style");
    style.dataset.motion = "";
    style.textContent = "[data-reveal]{opacity:0}";
    document.head.appendChild(style);

    const mo = new MutationObserver((records) => {
      for (const r of records) r.addedNodes.forEach((n) => n instanceof HTMLElement && scan(n, false));
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      style.remove();
    };
  }, []);

  return null;
}

/** Counts a number up from 0 when it scrolls into view. The server HTML already holds the final value. */
export function CountUp({ to, decimals = 0, duration = 1400 }: { to: number; decimals?: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion() || inViewport(el)) return;
    const fmt = (v: number) => v.toFixed(decimals);
    let raf = 0;
    el.textContent = fmt(0);

    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          el.textContent = fmt(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.textContent = fmt(to);
    };
  }, [to, decimals, duration]);

  return <span ref={ref}>{to.toFixed(decimals)}</span>;
}
