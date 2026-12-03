import { useId } from "react";
import { SIGNATURE_PATHS, SIGNATURE_TRANSFORM, SIGNATURE_VIEWBOX, SIX_PATHS } from "./paths";

type Props = { className?: string; label: string };

/**
 * The "Charbel Phanel" signature over the cobalt 6.
 * Final state by default; the opening animation fades the 6 in and sweeps the ink mask
 * from left to right so the signature appears to be written.
 */
export function Signature({ className, label }: Props) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox={SIGNATURE_VIEWBOX} className={className} role="img" aria-label={label}>
      <defs>
        <linearGradient id={`${id}-ink`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0.82" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <mask id={`${id}-reveal`} maskUnits="userSpaceOnUse" x="-1600" y="-700" width="3400" height="2050">
          <g transform="rotate(-14 538 325)">
            <rect data-sig="pen" x="0" y="-700" width="1400" height="2050" fill={`url(#${id}-ink)`} />
          </g>
        </mask>
      </defs>
      <g data-sig="six">
        <g transform={SIGNATURE_TRANSFORM} fill="var(--accent)">
          {SIX_PATHS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </g>
      <g mask={`url(#${id}-reveal)`}>
        <g transform={SIGNATURE_TRANSFORM} fill="currentColor">
          {SIGNATURE_PATHS.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </g>
      </g>
    </svg>
  );
}
