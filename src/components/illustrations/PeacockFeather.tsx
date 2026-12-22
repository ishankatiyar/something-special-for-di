import { useId } from "react";

interface Props {
  className?: string;
  /** Decorative by default. */
  title?: string;
}

/** A single, delicate peacock feather (Kanha's mor pankh). */
export function PeacockFeather({ className, title }: Props) {
  const uid = useId().replace(/:/g, "");
  const barbs: { y: number; len: number }[] = [];
  for (let y = 34; y <= 214; y += 4.2) {
    // Longest around the eye, tapering towards the quill.
    const t = (y - 34) / 180;
    const len = t < 0.35 ? 30 - Math.abs(t - 0.17) * 40 : 30 * (1 - (t - 0.35) * 1.25);
    barbs.push({ y, len: Math.max(4, len) });
  }

  return (
    <svg
      viewBox="0 0 80 240"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <radialGradient id={`eye-outer-${uid}`} cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#C5A46D" />
          <stop offset="70%" stopColor="#A8B5A2" />
          <stop offset="100%" stopColor="#A8B5A2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`barb-${uid}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#326B68" />
          <stop offset="60%" stopColor="#A8B5A2" />
          <stop offset="100%" stopColor="#C5A46D" />
        </linearGradient>
      </defs>

      {/* Barbs */}
      <g stroke={`url(#barb-${uid})`} strokeWidth="0.8" strokeLinecap="round" opacity="0.75">
        {barbs.map(({ y, len }, i) => (
          <g key={i}>
            <path d={`M40 ${y} Q ${40 - len * 0.55} ${y - 6} ${40 - len} ${y - 12}`} fill="none" />
            <path d={`M40 ${y} Q ${40 + len * 0.55} ${y - 6} ${40 + len} ${y - 12}`} fill="none" />
          </g>
        ))}
      </g>

      {/* Eye */}
      <ellipse cx="40" cy="62" rx="24" ry="31" fill={`url(#eye-outer-${uid})`} opacity="0.85" />
      <ellipse cx="40" cy="64" rx="15" ry="20" fill="#C5A46D" />
      <ellipse cx="40" cy="66" rx="11" ry="15" fill="#3E8C86" />
      <path
        d="M40 56 C 33 60, 31 68, 34 74 C 36 78, 40 80, 40 80 C 40 80, 44 78, 46 74 C 49 68, 47 60, 40 56 Z"
        fill="#1F3F5B"
      />
      <ellipse cx="38" cy="63" rx="1.6" ry="3" fill="#FAF7F0" opacity="0.5" />

      {/* Quill */}
      <path d="M40 238 C 41 180, 40 120, 40 40" stroke="#8F6F3A" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </svg>
  );
}
