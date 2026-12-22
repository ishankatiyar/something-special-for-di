/**
 * A symbolic, respectful representation of Radha Krishna:
 * Kanha's mor mukut (peacock-feather crown) and bansuri, and Shreeji's lotus,
 * resting together within a soft halo.
 *
 * Replace it with real artwork via `illustrations.radhaKrishna` in
 * personal-content.ts.
 */
export function DivineEmblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="halo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4DC" stopOpacity="1" />
          <stop offset="55%" stopColor="#F6E3C0" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#FAF7F0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="crown-gold" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#E9D19C" />
          <stop offset="100%" stopColor="#B89257" />
        </linearGradient>
        <radialGradient id="emblem-eye" cx="50%" cy="55%" r="60%">
          <stop offset="0%" stopColor="#C5A46D" />
          <stop offset="75%" stopColor="#A8B5A2" />
          <stop offset="100%" stopColor="#A8B5A2" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* halo */}
      <circle cx="150" cy="140" r="140" fill="url(#halo)" />
      <circle cx="150" cy="140" r="96" fill="none" stroke="#C5A46D" strokeWidth="0.8" opacity="0.6" />
      <circle cx="150" cy="140" r="104" fill="none" stroke="#E8B4BC" strokeWidth="0.6" strokeDasharray="1 6" opacity="0.9" />
      {/* soft rays */}
      <g stroke="#C5A46D" strokeWidth="0.6" opacity="0.35">
        {Array.from({ length: 24 }, (_, i) => {
          const a = (i * 15 * Math.PI) / 180;
          return (
            <line
              key={i}
              x1={150 + Math.cos(a) * 110}
              y1={140 + Math.sin(a) * 110}
              x2={150 + Math.cos(a) * 128}
              y2={140 + Math.sin(a) * 128}
            />
          );
        })}
      </g>

      {/* peacock feather rising from the crown */}
      <g transform="translate(150 118) rotate(12)">
        <g stroke="#7FA39B" strokeWidth="0.7" opacity="0.7" fill="none">
          {Array.from({ length: 16 }, (_, i) => {
            const y = -10 - i * 4.5;
            const len = 14 - Math.abs(i - 9) * 0.9;
            return (
              <g key={i}>
                <path d={`M0 ${y} q ${-len * 0.5} -4 ${-len} -9`} />
                <path d={`M0 ${y} q ${len * 0.5} -4 ${len} -9`} />
              </g>
            );
          })}
        </g>
        <ellipse cx="0" cy="-74" rx="15" ry="19" fill="url(#emblem-eye)" />
        <ellipse cx="0" cy="-72" rx="9" ry="12" fill="#C5A46D" />
        <ellipse cx="0" cy="-71" rx="6.5" ry="9" fill="#3E8C86" />
        <path d="M0 -77 C -4 -74, -5 -69, -3 -66 C -1.5 -64, 0 -63, 0 -63 C 0 -63, 1.5 -64, 3 -66 C 5 -69, 4 -74, 0 -77 Z" fill="#1F3F5B" />
        <path d="M0 0 L0 -60" stroke="#8F6F3A" strokeWidth="1" />
      </g>

      {/* mor mukut — crown */}
      <g transform="translate(150 146)">
        <path
          d="M-40 0 L-34 -26 L-20 -12 L-10 -36 L0 -16 L10 -36 L20 -12 L34 -26 L40 0 Z"
          fill="url(#crown-gold)"
          stroke="#8F6F3A"
          strokeWidth="0.8"
        />
        <rect x="-42" y="-2" width="84" height="9" rx="3" fill="url(#crown-gold)" stroke="#8F6F3A" strokeWidth="0.8" />
        {[-28, -14, 0, 14, 28].map((x, i) => (
          <circle key={x} cx={x} cy="2.5" r="2.2" fill={i % 2 ? "#326B68" : "#B9707C"} />
        ))}
        <circle cx="0" cy="-22" r="3" fill="#B9707C" />
        <circle cx="-34" cy="-26" r="2" fill="#FAF7F0" />
        <circle cx="34" cy="-26" r="2" fill="#FAF7F0" />
        <circle cx="-10" cy="-36" r="2" fill="#FAF7F0" />
        <circle cx="10" cy="-36" r="2" fill="#FAF7F0" />
      </g>

      {/* bansuri across */}
      <g transform="translate(150 176) rotate(-8)">
        <rect x="-92" y="-4" width="184" height="8" rx="4" fill="url(#crown-gold)" />
        {[-58, -70].map((x) => (
          <rect key={x} x={x} y="-4.5" width="3" height="9" fill="#B9707C" />
        ))}
        {[10, 22, 34, 46, 58, 70].map((x) => (
          <circle key={x} cx={x} cy="0" r="1.6" fill="#59463B" opacity="0.8" />
        ))}
        <circle cx="-36" cy="0" r="2.2" fill="#59463B" opacity="0.8" />
        <path d="M-68 4 q -3 10 -8 16 M-66 4 q 0 10 -2 18" stroke="#E8B4BC" strokeWidth="1.3" fill="none" />
      </g>

      {/* Shreeji's lotus */}
      <g transform="translate(150 236)">
        {[-58, -30, 30, 58].map((a) => (
          <path
            key={a}
            d="M0 0 C -13 -12, -9 -34, 0 -40 C 9 -34, 13 -12, 0 0 Z"
            fill="#E8B4BC"
            stroke="#B9707C"
            strokeWidth="0.5"
            strokeOpacity="0.5"
            transform={`rotate(${a})`}
          />
        ))}
        {[-14, 14].map((a) => (
          <path
            key={a}
            d="M0 0 C -12 -12, -9 -36, 0 -42 C 9 -36, 12 -12, 0 0 Z"
            fill="#F5DDE0"
            stroke="#B9707C"
            strokeWidth="0.5"
            strokeOpacity="0.5"
            transform={`rotate(${a})`}
          />
        ))}
        <path d="M0 0 C -11 -12, -8 -38, 0 -44 C 8 -38, 11 -12, 0 0 Z" fill="#FBEDEF" stroke="#B9707C" strokeWidth="0.5" strokeOpacity="0.6" />
        <path d="M-46 4 C -20 12, 20 12, 46 4" stroke="#A8B5A2" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}
