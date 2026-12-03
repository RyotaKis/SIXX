"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Wordmark } from "@/components/brand/Wordmark";
import { Signature } from "@/components/brand/Signature";
import type { Dictionary } from "@/data/dictionaries";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * 00 — Opening. Pinned scene scrubbed by scroll:
 * construction lines → SIXX outlines → ink fill → the 6 → the signature is written.
 * Without JS or with reduced motion, everything is shown in its final state.
 */
export function Opening({ dict }: { dict: Dictionary["opening"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const q = gsap.utils.selector(root);

      const guides = q("[data-wm='guides']");
      const outlines = q("[data-wm='outlines']");
      const fill = q("[data-wm='fill']");
      const six = q("[data-sig='six']");
      const pen = q("[data-sig='pen']");
      const cue = q("[data-cue]");
      const navMark = document.querySelector("[data-nav-wordmark]");

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "+=260%",
          pin: true,
          scrub: 0.6,
        },
      });

      tl.to(cue, { autoAlpha: 0, duration: 0.06 }, 0)
        .set(guides, { opacity: 1 }, 0)
        .fromTo(
          q("[data-wm='guides'] > *"),
          { attr: { "stroke-dasharray": "1 1", "stroke-dashoffset": 1 } },
          { attr: { "stroke-dashoffset": 0 }, duration: 0.22, stagger: 0.012 },
          0,
        )
        .set(outlines, { opacity: 1 }, 0.1)
        .fromTo(
          q("[data-wm='outlines'] > path"),
          { attr: { "stroke-dasharray": "1 1", "stroke-dashoffset": 1 } },
          { attr: { "stroke-dashoffset": 0 }, duration: 0.3, stagger: 0.04 },
          0.1,
        )
        .fromTo(fill, { opacity: 0 }, { opacity: 1, duration: 0.12 }, 0.4)
        .to([outlines, guides], { opacity: 0, duration: 0.1 }, 0.48)
        .fromTo(
          six,
          { opacity: 0, scale: 0.9, transformOrigin: "50% 70%" },
          { opacity: 1, scale: 1, duration: 0.12, ease: "power2.out" },
          0.56,
        )
        .fromTo(pen, { attr: { x: -1400 } }, { attr: { x: 0 }, duration: 0.32 }, 0.64)
        .to({}, { duration: 0.06 });

      if (navMark) {
        tl.fromTo(navMark, { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.05 }, 0.95);
      }
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      data-scene="opening"
      className="paper-grid relative flex h-svh flex-col items-center justify-center overflow-hidden px-6"
    >
      <h1 className="sr-only">SIXX — Charbel Phanel</h1>
      <div className="relative w-full max-w-6xl">
        <Wordmark className="w-full text-ink" />
        <div className="mt-[3%] flex justify-end">
          <Signature label={dict.signatureLabel} className="w-[58%] text-ink md:w-[34%]" />
        </div>
      </div>
      <div data-cue className="absolute bottom-8 flex flex-col items-center gap-3 text-muted">
        <span className="font-mono text-[11px] uppercase tracking-[0.3em]">{dict.scrollCue}</span>
        <span className="block h-10 w-px animate-pulse bg-current" aria-hidden />
      </div>
    </section>
  );
}
