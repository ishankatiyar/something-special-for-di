/** A delicate floral arch — a doorway into the little Vrindavan. */
export function FloralArch({ className, height = 540 }: { className?: string; height?: number }) {
  const H = height;
  const cx = 160;
  const cy = 170;
  const r = 130;

  // Points along the arch: up the left side, over the top, down the right.
  const points: { x: number; y: number; a: number }[] = [];
  for (let y = H - 20; y > cy; y -= 34) points.push({ x: cx - r, y, a: -90 });
  for (let deg = 180; deg >= 0; deg -= 15) {
    const rad = (deg * Math.PI) / 180;
    points.push({ x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad), a: 90 - deg });
  }
  for (let y = cy + 34; y <= H - 20; y += 34) points.push({ x: cx + r, y, a: 90 });

  return (
    <svg viewBox={`0 0 320 ${H}`} className={className} aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <path
        d={`M${cx - r} ${H} L${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy} L ${cx + r} ${H}`}
        fill="none"
        stroke="#C5A46D"
        strokeWidth="1.2"
        opacity="0.7"
      />
      <path
        d={`M${cx - r + 9} ${H} L${cx - r + 9} ${cy} A ${r - 9} ${r - 9} 0 0 1 ${cx + r - 9} ${cy} L ${cx + r - 9} ${H}`}
        fill="none"
        stroke="#E8B4BC"
        strokeWidth="0.8"
        strokeDasharray="2 5"
        opacity="0.8"
      />

      {points.map((p, i) => {
        const big = i % 3 === 0;
        return (
          <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.a})`}>
            {/* leaves */}
            <path d="M0 0 C 6 -4, 14 -4, 18 0 C 14 4, 6 4, 0 0 Z" fill="#A8B5A2" opacity="0.8" transform="rotate(-30)" />
            <path d="M0 0 C -6 -4, -14 -4, -18 0 C -14 4, -6 4, 0 0 Z" fill="#A8B5A2" opacity="0.6" transform="rotate(25)" />
            {big ? (
              <g>
                {[0, 72, 144, 216, 288].map((d) => (
                  <ellipse key={d} cx="0" cy="-5" rx="3.6" ry="5.5" fill="#E8B4BC" transform={`rotate(${d})`} />
                ))}
                <circle r="2.4" fill="#C5A46D" />
              </g>
            ) : (
              <circle r="2.6" fill={i % 2 ? "#F5DDE0" : "#C5A46D"} opacity="0.9" />
            )}
          </g>
        );
      })}
    </svg>
  );
}
