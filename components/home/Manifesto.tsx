"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { Dictionary } from "@/data/dictionaries";
import { LocalTime } from "./LocalTime";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** 01 — Manifesto. THINK. DESIGN. BUILD. light up one after another as the reader scrolls. */
export function Manifesto({ dict }: { dict: Dictionary["manifesto"] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const q = gsap.utils.selector(root);

      gsap.from(q("[data-intro] > *"), {
        y: 24,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: q("[data-intro]")[0], start: "top 80%" },
      });

      q("[data-pillar]").forEach((row) => {
        const word = row.querySelector("[data-word]");
        const detail = row.querySelector("[data-detail]");
        const rule = row.querySelector("[data-rule]");
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: row, start: "top 85%", end: "top 35%", scrub: 0.5 },
          })
          .fromTo(word, { opacity: 0.1, x: -40 }, { opacity: 1, x: 0 }, 0)
          .fromTo(rule, { scaleX: 0 }, { scaleX: 1, transformOrigin: "left center" }, 0)
          .fromTo(detail, { opacity: 0, y: 16 }, { opacity: 1, y: 0 }, 0.4);
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="manifesto" aria-labelledby="manifesto-title" className="relative px-6 py-32 md:px-10 md:py-48">
      <div className="mx-auto max-w-7xl">
        <div data-intro className="grid gap-8 md:grid-cols-12">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent md:col-span-3">{dict.chapter}</p>
          <div className="md:col-span-7">
            <h2 id="manifesto-title" className="sr-only">
              {dict.title}
            </h2>
            <p className="font-serif text-4xl leading-[1.05] md:text-6xl">{dict.positioning}</p>
            <p className="mt-6 max-w-xl text-lg text-muted md:text-xl">{dict.intro}</p>
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted md:col-span-2 md:text-right">
            {dict.location}
            <br />
            <LocalTime label={dict.localTime} />
          </p>
        </div>

        <ol className="mt-28 md:mt-40">
          {dict.pillars.map((p, i) => (
            <li key={p.word} data-pillar className="relative py-8 md:py-12">
              <span data-rule className="absolute inset-x-0 top-0 h-px bg-stone" aria-hidden />
              <div className="grid items-end gap-6 md:grid-cols-12">
                <p
                  data-word
                  className="font-serif text-[clamp(3.5rem,13vw,11rem)] leading-[0.9] tracking-tight md:col-span-8"
                >
                  {p.word}
                </p>
                <div data-detail className="md:col-span-4 md:pb-4">
                  <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                    0{i + 1} · {p.pillar}
                  </p>
                  <p className="mt-3 text-base text-muted md:text-lg">{p.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
