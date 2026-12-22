"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { content } from "@/content/personal-content";
import { KadambaTree } from "./illustrations/KadambaTree";
import { ChapterHeading } from "./ui/ChapterHeading";
import { Reveal } from "./ui/Reveal";

const TILTS = [-6, 4, -3, 7, -5, 3, -7, 5];
const THREADS = [26, 40, 18, 34, 22, 44, 30, 16];

/** Chapter 4 — My Prayers for You. */
export function PrayerTree({ number }: { number: number }) {
  const { prayers } = content;
  const [active, setActive] = useState<string | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const activeNote = prayers.notes.find((n) => n.id === active);
  const activeIndex = prayers.notes.findIndex((n) => n.id === active);

  return (
    <section
      aria-labelledby="prayers-title"
      className="relative overflow-hidden px-5 py-24 sm:py-32"
      style={{ background: "linear-gradient(180deg, rgba(223,229,220,0) 0%, rgba(223,229,220,0.45) 35%, rgba(223,229,220,0) 100%)" }}
    >
      <ChapterHeading id="prayers-title" number={number} {...prayers} />

      <Reveal className="relative mx-auto mt-10 grid w-full max-w-[34rem] [&>*]:col-start-1 [&>*]:row-start-1">
        <KadambaTree className="w-full self-start" />

        {/* Prayer notes hanging from the branches */}
        <ul className="relative flex flex-wrap content-start justify-center gap-x-3 gap-y-1 self-start px-2 pt-[30%] pb-[20%] sm:gap-x-5">
          {prayers.notes.map((note, i) => {
            const isActive = note.id === active;
            const wasSeen = seen.includes(note.id);
            return (
              <li
                key={note.id}
                className="sway flex flex-col items-center"
                style={{ ["--tilt" as string]: `${TILTS[i % TILTS.length]}deg`, animationDelay: `${-i * 1.3}s` }}
              >
                <span aria-hidden="true" className="bg-gold/70 w-px" style={{ height: THREADS[i % THREADS.length] }} />
                <button
                  type="button"
                  aria-pressed={isActive}
                  aria-controls="prayer-reveal"
                  onClick={() => {
                    setActive(note.id);
                    setSeen((s) => (s.includes(note.id) ? s : [...s, note.id]));
                  }}
                  className={`paper font-hand relative min-h-12 min-w-[5.5rem] rounded-[3px] px-3 pt-3 pb-2 text-lg leading-tight transition-all duration-500 hover:-translate-y-0.5 ${
                    isActive ? "text-teal ring-lotus-deep/50 ring-2" : wasSeen ? "text-ink-soft" : "text-ink"
                  }`}
                >
                  <span aria-hidden="true" className="bg-lotus absolute top-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full" />
                  {note.label ?? `prayer ${i + 1}`}
                  <span className="sr-only">{isActive ? " (showing)" : ""}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <div id="prayer-reveal" aria-live="polite" className="mx-auto -mt-4 min-h-[9rem] max-w-md text-center">
        <AnimatePresence mode="wait">
          {activeNote ? (
            <motion.figure
              key={activeNote.id}
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="px-4"
            >
              <svg viewBox="0 0 40 16" className="text-sage mx-auto h-4 w-10" aria-hidden="true">
                <path d="M2 8 C 10 0, 30 0, 38 8 C 30 16, 10 16, 2 8 Z" fill="currentColor" opacity="0.8" />
                <path d="M4 8 H36" stroke="#FAF7F0" strokeWidth="0.8" />
              </svg>
              <blockquote className="font-heading text-ink mt-3 text-2xl leading-snug italic sm:text-[1.75rem]">
                {activeNote.prayer}
              </blockquote>
              <figcaption className="sr-only">Prayer {activeIndex + 1}</figcaption>
            </motion.figure>
          ) : (
            <motion.p
              key="hint"
              className="font-hand text-ink-soft pt-6 text-xl"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {prayers.hint}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
