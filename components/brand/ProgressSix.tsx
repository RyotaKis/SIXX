"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Single-stroke "6" used as the page's reading-progress indicator. */
export const SIX_STROKE = "M27 5 C16 10 7 21 7 33 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0";

export function ProgressSix({ label }: { label: string }) {
  const ref = useRef<SVGPathElement>(null);

  useGSAP(() => {
    const path = ref.current;
    if (!path) return;
    gsap.set(path, { attr: { "stroke-dashoffset": 1 } });
    ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => gsap.set(path, { attr: { "stroke-dashoffset": 1 - self.progress } }),
    });
  });

  return (
    <svg viewBox="0 0 40 52" className="h-8 w-auto" role="img" aria-label={label}>
      <path d={SIX_STROKE} fill="none" stroke="var(--stone)" strokeWidth={3.5} strokeLinecap="round" />
      <path
        ref={ref}
        d={SIX_STROKE}
        fill="none"
        stroke="var(--accent)"
        strokeWidth={3.5}
        strokeLinecap="round"
        pathLength={1}
        strokeDasharray="1 1"
        strokeDashoffset={1}
      />
    </svg>
  );
}
