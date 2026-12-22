"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { LetterCard } from "@/content/types";
import { CardIcon } from "./ui/CardIcon";

interface Props {
  card: LetterCard;
  /** Already opened during an earlier visit. */
  wasOpened: boolean;
  tilt: number;
  onOpen: (card: LetterCard, done: () => void) => void;
}

/**
 * A sealed envelope. On click the flap lifts, the letter slides out,
 * and then the full letter opens in a dialog.
 */
export function EmotionalEnvelope({ card, wasOpened, tilt, onOpen }: Props) {
  const [opening, setOpening] = useState(false);
  const reduce = useReducedMotion();
  const ease = [0.22, 1, 0.36, 1] as const;

  const handleClick = () => {
    if (opening) return;
    setOpening(true);
    const done = () => setOpening(false);
    setTimeout(() => onOpen(card, done), reduce ? 0 : 950);
  };

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      aria-haspopup="dialog"
      aria-label={`Open the letter: ${card.title}${wasOpened ? " (read before)" : ""}`}
      className="group flex w-full flex-col items-center rounded-lg p-2 text-center"
      style={{ rotate: tilt }}
      whileHover={{ y: -4, rotate: tilt * 0.4 }}
      transition={{ duration: 0.6, ease }}
    >
      <div className="relative aspect-[10/7] w-full [perspective:900px]">
        {/* back of envelope */}
        <div className="absolute inset-0 rounded-[6px] bg-[#EFE2CC] shadow-[0_12px_28px_-14px_rgba(89,70,59,0.45)]" />

        {/* the letter inside */}
        <motion.div
          className="paper absolute inset-x-[9%] top-[8%] bottom-[10%] z-[2] flex flex-col items-center justify-start gap-1.5 rounded-[3px] pt-[9%]"
          initial={false}
          animate={{ y: opening ? "-46%" : "0%" }}
          transition={{ duration: 0.7, ease, delay: opening ? 0.35 : 0 }}
        >
          <span className="bg-ink/15 h-[3px] w-1/2 rounded-full" />
          <span className="bg-ink/10 h-[3px] w-2/3 rounded-full" />
          <span className="bg-ink/10 h-[3px] w-3/5 rounded-full" />
        </motion.div>

        {/* front pocket */}
        <div
          className="absolute inset-0 z-[3] rounded-[6px] bg-[#F6ECDC]"
          style={{
            clipPath: "polygon(0 0, 50% 54%, 100% 0, 100% 100%, 0 100%)",
            backgroundImage: "var(--paper-noise)",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-[3] rounded-[6px]"
          style={{
            background:
              "linear-gradient(to top right, transparent 49.6%, rgba(197,164,109,0.35) 50%, transparent 50.4%), linear-gradient(to top left, transparent 49.6%, rgba(197,164,109,0.35) 50%, transparent 50.4%)",
            clipPath: "polygon(0 100%, 50% 54%, 100% 100%)",
          }}
        />

        {/* flap */}
        <motion.div
          className="absolute inset-x-0 top-0 h-[58%] origin-top"
          style={{ transformStyle: "preserve-3d", zIndex: opening ? 1 : 4 }}
          initial={false}
          animate={{ rotateX: opening ? 180 : 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <div
            className="absolute inset-0 bg-[#EAD8BB]"
            style={{
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              backgroundImage: "var(--paper-noise)",
            }}
          />
        </motion.div>

        {/* wax seal */}
        <motion.span
          className={`absolute top-[58%] left-1/2 z-[5] flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-md sm:size-11 ${
            wasOpened ? "bg-lotus text-ivory" : "bg-lotus-deep text-ivory"
          }`}
          initial={false}
          animate={{ opacity: opening ? 0 : 1, scale: opening ? 0.6 : 1 }}
          transition={{ duration: 0.35 }}
        >
          <span className="absolute inset-[3px] rounded-full border border-white/30" />
          <CardIcon name={card.icon} className="size-4 sm:size-[1.15rem]" />
        </motion.span>
      </div>

      <span className="font-heading text-ink group-hover:text-teal mt-4 text-[1.15rem] leading-snug transition-colors sm:text-xl">
        {card.title}
      </span>
      {card.subtitle && <span className="text-ink-soft mt-1 text-sm italic">{card.subtitle}</span>}
    </motion.button>
  );
}
