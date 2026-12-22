"use client";

import { motion, useReducedMotion } from "motion/react";
import { useMemo } from "react";

/**
 * A few flower petals drifting down once — used as the surprise opens.
 * Deliberately sparse; skipped entirely for reduced-motion visitors.
 */
export function PetalFall({ count = 16 }: { count?: number }) {
  const reduce = useReducedMotion();

  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2.4,
        duration: 7 + Math.random() * 4,
        drift: (Math.random() - 0.5) * 120,
        spin: (Math.random() - 0.5) * 540,
        size: 10 + Math.random() * 10,
        color: ["#E8B4BC", "#F5DDE0", "#EFC3CA", "#F3E3C6"][i % 4],
      })),
    [count],
  );

  if (reduce) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {petals.map((p) => (
        <motion.svg
          key={p.id}
          viewBox="0 0 20 28"
          className="absolute -top-8"
          style={{ left: `${p.left}%`, width: p.size, height: p.size * 1.4 }}
          initial={{ y: 0, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: "110vh",
            x: [0, p.drift * 0.6, p.drift * -0.3, p.drift],
            rotate: p.spin,
            opacity: [0, 0.95, 0.95, 0],
          }}
          transition={{ duration: p.duration, delay: p.delay, ease: "linear" }}
        >
          <path d="M10 27 C 2 20, 0 10, 10 1 C 20 10, 18 20, 10 27 Z" fill={p.color} />
          <path d="M10 25 C 9 18, 9 10, 10 4" stroke="#B9707C" strokeWidth="0.5" strokeOpacity="0.35" fill="none" />
        </motion.svg>
      ))}
    </div>
  );
}
