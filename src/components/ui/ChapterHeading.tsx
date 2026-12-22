import type { SectionText } from "@/content/types";
import { Reveal } from "./Reveal";

interface Props extends SectionText {
  id: string;
  /** Chapter number, shown softly as a Roman numeral. */
  number?: number;
  align?: "center" | "left";
  tone?: "light" | "dark";
}

const roman = (n: number) =>
  ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][n] ?? String(n);

/** The quiet heading that opens every chapter. */
export function ChapterHeading({ id, number, eyebrow, title, intro, align = "center", tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-xl text-center" : "max-w-xl"}>
      <p
        className={`font-heading text-sm tracking-[0.25em] uppercase ${dark ? "text-[#E6D3AA]" : "text-gold-deep"}`}
      >
        {number ? <span aria-hidden="true">{roman(number)} · </span> : null}
        {eyebrow}
      </p>
      <h2
        id={id}
        className={`font-heading mt-3 text-[2rem] leading-tight font-medium sm:text-[2.5rem] ${dark ? "text-ivory" : "text-ink"}`}
      >
        {title}
      </h2>
      <Ornament className={`mt-4 ${align === "center" ? "mx-auto" : ""}`} />
      {intro && (
        <p className={`mt-5 text-[1.02rem] leading-relaxed ${dark ? "text-ivory/85" : "text-ink-soft"}`}>{intro}</p>
      )}
    </Reveal>
  );
}

/** A tiny lotus-and-line ornament used as a divider. */
export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 16" className={`h-4 w-28 ${className}`} aria-hidden="true">
      <path d="M4 8 H44" stroke="#C5A46D" strokeWidth="0.8" />
      <path d="M76 8 H116" stroke="#C5A46D" strokeWidth="0.8" />
      <g transform="translate(60 13)">
        <path d="M0 0 C -4 -3, -3.5 -9, 0 -12 C 3.5 -9, 4 -3, 0 0 Z" fill="#E8B4BC" />
        <path d="M0 0 C -7 -1, -9 -6, -8 -8 C -5 -6, -2 -3, 0 0 Z" fill="#E8B4BC" opacity="0.8" />
        <path d="M0 0 C 7 -1, 9 -6, 8 -8 C 5 -6, 2 -3, 0 0 Z" fill="#E8B4BC" opacity="0.8" />
      </g>
      <circle cx="48" cy="8" r="1.4" fill="#C5A46D" />
      <circle cx="72" cy="8" r="1.4" fill="#C5A46D" />
    </svg>
  );
}
