import { WORDMARK } from "./paths";

const W = WORDMARK.advance;
const CAP = WORDMARK.capHeight;
const PAD = 60;

/** Construction lines drawn before the letters: baseline, cap height, mid line and glyph bounds. */
const guides = [
  { x1: -PAD, y1: 0, x2: W + PAD, y2: 0 },
  { x1: -PAD, y1: -CAP, x2: W + PAD, y2: -CAP },
  { x1: -PAD, y1: -CAP / 2, x2: W + PAD, y2: -CAP / 2 },
  ...WORDMARK.glyphs.map((g) => ({ x1: g.x, y1: 60, x2: g.x, y2: -CAP - 60 })),
  { x1: W, y1: 60, x2: W, y2: -CAP - 60 },
];

type Props = { className?: string; title?: string };

/**
 * SIXX wordmark (DM Serif Display outlines). Renders in its final, filled state by default;
 * the opening animation draws the guides and outlines, then fades the fill in.
 */
export function Wordmark({ className, title = "SIXX" }: Props) {
  return (
    <svg
      viewBox={`${-PAD} ${-CAP - PAD} ${W + PAD * 2} ${CAP + PAD * 2}`}
      className={className}
      role="img"
      aria-label={title}
    >
      <g data-wm="guides" fill="none" stroke="var(--accent)" strokeWidth={1.5} opacity={0}>
        {guides.map((l, i) => (
          <line key={i} {...l} pathLength={1} vectorEffect="non-scaling-stroke" />
        ))}
        <circle cx={WORDMARK.glyphs[0].x + 260} cy={-CAP / 2} r={330} pathLength={1} vectorEffect="non-scaling-stroke" />
      </g>
      <g data-wm="outlines" fill="none" stroke="var(--accent)" strokeWidth={2} opacity={0}>
        {WORDMARK.glyphs.map((g, i) => (
          <path key={i} d={g.d} transform={`translate(${g.x} 0) scale(1 -1)`} pathLength={1} vectorEffect="non-scaling-stroke" />
        ))}
      </g>
      <g data-wm="fill" fill="currentColor">
        {WORDMARK.glyphs.map((g, i) => (
          <path key={i} d={g.d} transform={`translate(${g.x} 0) scale(1 -1)`} />
        ))}
      </g>
    </svg>
  );
}
