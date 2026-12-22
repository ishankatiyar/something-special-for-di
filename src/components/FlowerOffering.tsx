"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { content } from "@/content/personal-content";
import { DivineEmblem } from "./illustrations/DivineEmblem";
import { Lotus } from "./illustrations/Lotus";
import { ChapterHeading } from "./ui/ChapterHeading";
import { Prose } from "./ui/Prose";
import { Reveal } from "./ui/Reveal";
import { SoftButton } from "./ui/SoftButton";

const MAX_SHOWN = 7;

function Diya({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <ellipse cx="20" cy="15" rx="7" ry="10" fill="#F6D58E" opacity="0.35" className="glow" />
      <path d="M20 6 C 16 12, 17 18, 20 20 C 23 18, 24 12, 20 6 Z" fill="#E9B95A" />
      <path d="M20 11 C 18.5 14, 19 17, 20 18 C 21 17, 21.5 14, 20 11 Z" fill="#FFF3D2" />
      <path d="M6 24 C 10 34, 30 34, 34 24 Z" fill="#C5A46D" />
      <path d="M6 24 H34" stroke="#8F6F3A" strokeWidth="1" />
    </svg>
  );
}

/** Chapter 8 — A Flower for Shreeji. */
export function FlowerOffering({ number }: { number: number }) {
  const { offering, illustrations } = content;
  const [offered, setOffered] = useState(0);
  const [flying, setFlying] = useState(false);
  const art = illustrations.radhaKrishna;

  return (
    <section aria-labelledby="offering-title" className="relative px-5 py-24 sm:py-32">
      <ChapterHeading id="offering-title" number={number} {...offering} />

      <Reveal className="relative mx-auto mt-12 flex max-w-sm flex-col items-center">
        {/* Shrine niche */}
        <div className="relative w-full overflow-hidden rounded-t-full border border-gold/50 px-6 pt-10 pb-4">
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{ background: "radial-gradient(ellipse at 50% 35%, #FFF4DC 0%, #F8EBDA 45%, #F3ECDF 100%)" }}
          />
          <div aria-hidden="true" className="border-lotus/60 absolute inset-2 rounded-t-full border border-dashed" />
          <div className="relative">
            {art ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={art.src} alt={art.alt} className="mx-auto aspect-[4/5] w-56 rounded-t-full object-cover" />
            ) : (
              <DivineEmblem className="mx-auto w-full max-w-[16rem]" />
            )}
            <p className="font-deva text-ink-soft mt-1 text-center text-lg">श्री राधा कृष्ण</p>
          </div>

          {/* pedestal where flowers rest */}
          <div className="relative mt-3 flex h-12 items-end justify-center">
            <div aria-hidden="true" className="bg-gold/40 absolute inset-x-4 bottom-1 h-1.5 rounded-full" />
            <div className="relative flex -space-x-3" aria-hidden="true">
              <AnimatePresence>
                {Array.from({ length: Math.min(offered, MAX_SHOWN) }, (_, i) => (
                  <motion.div key={i} initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}>
                    <Lotus className="h-9 w-11" />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>

          <div className="absolute bottom-3 left-3">
            <Diya className="size-9" />
          </div>
          <div className="absolute right-3 bottom-3">
            <Diya className="size-9" />
          </div>
        </div>

        {/* the lotus in flight */}
        <AnimatePresence>
          {flying && (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[4.5rem] left-1/2 z-10 -ml-8"
              initial={{ y: 150, x: 0, opacity: 0, scale: 0.7, rotate: -10 }}
              animate={{ y: [150, 40, 0], x: [0, -26, 0], opacity: [0, 1, 1], scale: [0.7, 1.1, 0.9], rotate: [-10, 6, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.8, ease: "easeInOut" }}
              onAnimationComplete={() => {
                setFlying(false);
                setOffered((n) => n + 1);
              }}
            >
              <Lotus className="h-14 w-16 drop-shadow-[0_6px_10px_rgba(185,112,124,0.35)]" />
            </motion.div>
          )}
        </AnimatePresence>

        <SoftButton className="mt-8" onClick={() => setFlying(true)} disabled={flying}>
          {offered === 0 ? offering.buttonLabel : offering.againLabel}
        </SoftButton>
      </Reveal>

      <div aria-live="polite" className="mx-auto mt-10 max-w-lg">
        <AnimatePresence>
          {offered > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <Prose text={offering.prayer} className="font-heading text-ink text-[1.3rem] leading-relaxed italic sm:text-[1.4rem]" />
              <p className="font-deva text-teal mt-5 text-lg">॥ राधे राधे ॥</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
