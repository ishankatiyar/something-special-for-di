"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { content } from "@/content/personal-content";
import { ChapterHeading } from "./ui/ChapterHeading";
import { Prose } from "./ui/Prose";
import { Reveal } from "./ui/Reveal";
import { SoftButton } from "./ui/SoftButton";

const ease = [0.22, 1, 0.36, 1] as const;

/** Two arms gently closing around a heart, and a few petals rising. */
function Embrace() {
  const petals = [
    { x: -70, d: 0.9 },
    { x: -34, d: 1.2 },
    { x: 8, d: 1.0 },
    { x: 46, d: 1.35 },
    { x: 78, d: 1.1 },
  ];
  return (
    <div className="relative mx-auto h-48 w-56" aria-hidden="true">
      <svg viewBox="0 0 220 180" className="absolute inset-0 h-full w-full">
        <motion.path
          d="M46 30 C 4 76, 30 156, 102 150"
          fill="none"
          stroke="#C5A46D"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease }}
        />
        <motion.path
          d="M174 30 C 216 76, 190 156, 118 150"
          fill="none"
          stroke="#C5A46D"
          strokeWidth="2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease }}
        />
        <motion.path
          d="M110 136 C 76 112, 64 92, 72 76 C 80 60, 102 62, 110 78 C 118 62, 140 60, 148 76 C 156 92, 144 112, 110 136 Z"
          fill="#E8B4BC"
          stroke="#B9707C"
          strokeWidth="1"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: [0.6, 1.06, 1], opacity: 1 }}
          transition={{ duration: 1.3, ease, delay: 0.9 }}
          style={{ originX: "50%", originY: "50%" }}
        />
      </svg>
      {petals.map((p, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 20 28"
          className="absolute bottom-6 left-1/2 h-5 w-3.5"
          initial={{ x: p.x, y: 0, opacity: 0, rotate: 0 }}
          animate={{ y: -150, opacity: [0, 0.9, 0], rotate: i % 2 ? 120 : -120 }}
          transition={{ duration: 3.2, delay: p.d, ease: "easeOut" }}
        >
          <path d="M10 27 C 2 20, 0 10, 10 1 C 20 10, 18 20, 10 27 Z" fill={i % 2 ? "#F5DDE0" : "#E8B4BC"} />
        </motion.svg>
      ))}
    </div>
  );
}

/** Chapter 9 — A Little Hug From Me. */
export function VirtualHug({ number }: { number: number }) {
  const { hug, signature } = content;
  const [hugs, setHugs] = useState(0);

  return (
    <section
      aria-labelledby="hug-title"
      className="relative px-5 py-24 sm:py-32"
      style={{ background: "linear-gradient(180deg, rgba(243,236,223,0) 0%, rgba(243,236,223,0.8) 50%, rgba(243,236,223,0) 100%)" }}
    >
      <ChapterHeading id="hug-title" number={number} eyebrow={hug.eyebrow} title={hug.title} />

      <Reveal className="mx-auto mt-8 max-w-lg text-center">
        <p className="font-heading text-ink text-[1.6rem] leading-snug italic sm:text-[1.9rem]">{hug.message}</p>
      </Reveal>

      <div className="mx-auto mt-6 max-w-lg text-center">
        <div className="min-h-48">
          <AnimatePresence mode="wait">{hugs > 0 && <Embrace key={hugs} />}</AnimatePresence>
        </div>

        <SoftButton onClick={() => setHugs((n) => n + 1)} variant={hugs > 0 ? "quiet" : "primary"}>
          {hugs > 0 ? hug.againLabel : hug.buttonLabel}
        </SoftButton>

        <div aria-live="polite">
          <AnimatePresence>
            {hugs > 0 && (
              <motion.div
                className="paper mt-10 rounded-md px-8 py-8 text-left"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.1, ease, delay: 1.8 }}
              >
                <Prose text={hug.response} className="text-ink text-[1.04rem] leading-[1.85]" />
                <p className="font-hand text-teal mt-5 text-right text-2xl">{signature.name}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
