"use client";

import { motion } from "motion/react";

interface Props {
  className?: string;
  /** Closed bud (false) or open bloom (true). Animated between the two. */
  open?: boolean;
  /** Slightly different colourway for variety. */
  tone?: "pink" | "ivory";
  withLeaf?: boolean;
}

const petal = (w: number, h: number) =>
  `M0 0 C ${-w} ${-h * 0.35}, ${-w * 0.7} ${-h * 0.9}, 0 ${-h} C ${w * 0.7} ${-h * 0.9}, ${w} ${-h * 0.35}, 0 0 Z`;

/** A minimalist lotus that can bloom from a bud. */
export function Lotus({ className, open = true, tone = "pink", withLeaf = false }: Props) {
  const back = tone === "pink" ? "#E8B4BC" : "#F3E3D3";
  const front = tone === "pink" ? "#F2CCD2" : "#FFF8EE";
  const line = tone === "pink" ? "#B9707C" : "#C5A46D";

  const backPetals = [-62, -32, 32, 62];
  const frontPetals = [-40, -14, 14, 40];
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true">
      {withLeaf && (
        <path
          d="M14 92 C 30 80, 90 80, 106 92 C 90 99, 30 99, 14 92 Z"
          fill="#A8B5A2"
          opacity="0.7"
        />
      )}
      <g transform="translate(60 88)">
        {backPetals.map((a, i) => (
          <motion.path
            key={`b${i}`}
            d={petal(13, 54)}
            fill={back}
            stroke={line}
            strokeWidth="0.6"
            strokeOpacity="0.5"
            style={{ originX: "50%", originY: "100%" }}
            initial={false}
            animate={{ rotate: open ? a : a * 0.15 }}
            transition={{ duration: 1.2, ease, delay: open ? 0.08 * i : 0 }}
          />
        ))}
        {frontPetals.map((a, i) => (
          <motion.path
            key={`f${i}`}
            d={petal(12, 50)}
            fill={front}
            stroke={line}
            strokeWidth="0.6"
            strokeOpacity="0.55"
            style={{ originX: "50%", originY: "100%" }}
            initial={false}
            animate={{ rotate: open ? a : a * 0.2 }}
            transition={{ duration: 1.1, ease, delay: open ? 0.1 + 0.08 * i : 0 }}
          />
        ))}
        <path d={petal(11, 52)} fill={front} stroke={line} strokeWidth="0.6" strokeOpacity="0.6" />
        <path d="M0 -6 L0 -40" stroke={line} strokeWidth="0.5" strokeOpacity="0.35" />
      </g>
    </svg>
  );
}
