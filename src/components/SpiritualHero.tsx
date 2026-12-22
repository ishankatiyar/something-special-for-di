"use client";

import { ChevronDown } from "lucide-react";
import { motion } from "motion/react";
import { content } from "@/content/personal-content";
import { DivineEmblem } from "./illustrations/DivineEmblem";
import { VrindavanScene } from "./illustrations/VrindavanScene";
import { HiddenSurprise } from "./HiddenSurprise";
import { PeacockFeather } from "./illustrations/PeacockFeather";
import { Ornament } from "./ui/ChapterHeading";

/** Chapter 2 — Shreeji Ki Pyari Sakhi. */
export function SpiritualHero() {
  const { site, hero, illustrations, sections, hidden } = content;
  const ease = [0.22, 1, 0.36, 1] as const;
  const art = illustrations.radhaKrishna;

  return (
    <section aria-labelledby="site-title" className="relative flex min-h-[100svh] flex-col overflow-hidden">
      {/* dawn light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[70%]"
        style={{ background: "radial-gradient(ellipse at 50% 30%, rgba(245,221,224,0.5), rgba(250,247,240,0) 60%)" }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-2xl flex-1 flex-col items-center px-6 pt-14 pb-48 text-center sm:pt-20 sm:pb-[22vw]">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2.4, ease, delay: 0.4 }}
          className="w-52 sm:w-64"
        >
          {art ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={art.src}
              alt={art.alt}
              className="aspect-[4/5] w-full rounded-t-full border-[6px] border-white object-cover shadow-[0_20px_50px_-24px_rgba(89,70,59,0.5)]"
            />
          ) : (
            <DivineEmblem className="w-full" />
          )}
        </motion.div>

        <motion.h1
          id="site-title"
          className="font-heading text-ink mt-6 text-[2.5rem] leading-[1.1] font-medium sm:text-[3.25rem]"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease, delay: 0.9 }}
        >
          {site.title}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 1.4 }}
        >
          <Ornament className="mx-auto mt-4" />
          <p className="font-heading text-teal mt-4 text-xl leading-snug italic sm:text-[1.4rem]">{hero.subtitle}</p>
        </motion.div>

        <motion.p
          className="text-ink-soft mt-8 max-w-lg text-[1.02rem] leading-[1.85]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease, delay: 2 }}
        >
          {hero.introduction}
        </motion.p>

        <motion.a
          href="#chapters"
          className="text-ink-soft hover:text-ink mt-10 flex min-h-11 flex-col items-center gap-1 rounded-md px-3 text-sm tracking-[0.2em] uppercase transition-colors"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 2.8 }}
        >
          <span className="font-heading">{hero.scrollHint}</span>
          <ChevronDown className="drift-down size-5" strokeWidth={1.25} aria-hidden="true" />
        </motion.a>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 sm:h-[27vw]">
        <VrindavanScene className="h-full w-full" />
      </div>

      {sections.hiddenSurprises && (
        <HiddenSurprise
          card={hidden.peacockFeather}
          label="A peacock feather resting by the Yamuna — something is tucked beneath it"
          className="absolute right-[7%] bottom-[5.5rem] z-10 sm:right-[12%] sm:bottom-[11vw]"
        >
          <PeacockFeather className="h-12 w-5 rotate-[58deg] opacity-80 transition-opacity group-hover:opacity-100" />
        </HiddenSurprise>
      )}
    </section>
  );
}
