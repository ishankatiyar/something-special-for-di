/** A small glass jar holding folded notes. `count` controls how many are visible. */
export function GlassJar({ className, count }: { className?: string; count: number }) {
  // Pre-arranged positions so the notes settle naturally at the bottom first.
  const slots: [number, number, number][] = [
    [78, 214, -18], [112, 220, 12], [146, 214, -6], [92, 196, 28], [132, 198, -22],
    [160, 192, 16], [70, 186, 8], [110, 176, -12], [146, 172, 24], [86, 160, -28],
    [124, 154, 6], [158, 150, -16], [100, 136, 18], [138, 132, -8],
  ];
  const colors = ["#F5DDE0", "#FFF8EE", "#DFE5DC", "#F3E3C6", "#E8B4BC"];
  const visible = slots.slice(0, Math.max(0, Math.min(count, slots.length)));

  return (
    <svg viewBox="0 0 230 260" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="glass" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.55" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.45" />
        </linearGradient>
        <clipPath id="jar-inside">
          <path d="M60 78 C 40 92, 36 112, 36 140 L 36 214 C 36 232, 50 240, 68 240 L 162 240 C 180 240, 194 232, 194 214 L 194 140 C 194 112, 190 92, 170 78 Z" />
        </clipPath>
      </defs>

      {/* shadow */}
      <ellipse cx="115" cy="246" rx="86" ry="8" fill="#59463B" opacity="0.08" />

      {/* notes inside */}
      <g clipPath="url(#jar-inside)">
        {visible.map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            <rect x="-15" y="-9" width="30" height="18" rx="2" fill={colors[i % colors.length]} stroke="#C5A46D" strokeWidth="0.6" strokeOpacity="0.6" />
            <path d="M-15 -9 L0 1 L15 -9" stroke="#C5A46D" strokeWidth="0.5" fill="none" strokeOpacity="0.5" />
          </g>
        ))}
      </g>

      {/* glass body */}
      <path
        d="M60 78 C 40 92, 36 112, 36 140 L 36 214 C 36 232, 50 240, 68 240 L 162 240 C 180 240, 194 232, 194 214 L 194 140 C 194 112, 190 92, 170 78 Z"
        fill="url(#glass)"
        stroke="#A8B5A2"
        strokeWidth="1.6"
      />
      {/* neck */}
      <path d="M66 62 L66 80 M164 62 L164 80" stroke="#A8B5A2" strokeWidth="1.6" />
      {/* highlights */}
      <path d="M52 126 C 50 150, 50 186, 54 214" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" fill="none" />
      <path d="M62 112 C 64 106, 68 100, 72 96" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.7" fill="none" />

      {/* lid */}
      <rect x="58" y="44" width="114" height="22" rx="6" fill="#C5A46D" />
      <rect x="58" y="44" width="114" height="7" rx="3.5" fill="#D9BE8A" />
      {/* ribbon */}
      <path d="M58 60 L172 60" stroke="#E8B4BC" strokeWidth="5" />
      <path d="M150 60 C 160 70, 170 76, 176 92 M150 60 C 148 74, 152 84, 160 96" stroke="#E8B4BC" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="150" cy="60" r="5" fill="#B9707C" />
    </svg>
  );
}
