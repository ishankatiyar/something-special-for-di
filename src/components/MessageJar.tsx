"use client";

import { AnimatePresence, motion, useAnimationControls } from "motion/react";
import { useEffect, useState } from "react";
import { content } from "@/content/personal-content";
import { GlassJar } from "./illustrations/GlassJar";
import { ChapterHeading } from "./ui/ChapterHeading";
import { Reveal } from "./ui/Reveal";
import { SoftButton } from "./ui/SoftButton";

const SESSION_KEY = "sakhi:jar-remaining";

function shuffled(count: number, avoidFirst?: number) {
  const arr = Array.from({ length: count }, (_, i) => i);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Never show the same note twice in a row across a refill.
  if (avoidFirst !== undefined && arr.length > 1 && arr[arr.length - 1] === avoidFirst) {
    [arr[0], arr[arr.length - 1]] = [arr[arr.length - 1], arr[0]];
  }
  return arr;
}

type Pick = { kind: "note"; index: number; key: number } | { kind: "empty"; key: number };

/** Chapter 6 — A Jar Full of Little Reasons. */
export function MessageJar({ number }: { number: number }) {
  const { jar } = content;
  const total = jar.notes.length;
  // Remaining note indices for this visit; we pop from the end.
  const [remaining, setRemaining] = useState<number[] | null>(null);
  const [pick, setPick] = useState<Pick | null>(null);
  const [lastIndex, setLastIndex] = useState<number | undefined>(undefined);
  const controls = useAnimationControls();

  useEffect(() => {
    let initial: number[] | null = null;
    try {
      const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? "null");
      if (Array.isArray(saved) && saved.every((n) => typeof n === "number" && n < total)) initial = saved;
    } catch {
      /* ignore */
    }
    setRemaining(initial ?? shuffled(total));
  }, [total]);

  const save = (next: number[]) => {
    setRemaining(next);
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
    } catch {
      /* ignore */
    }
  };

  const pickNote = () => {
    if (!remaining || total === 0) return;
    void controls.start({ rotate: [0, -3, 3, -1.5, 0], transition: { duration: 0.7 } });
    if (remaining.length === 0) {
      // Every note has been read: say so gently, then refill the jar.
      setPick({ kind: "empty", key: Date.now() });
      save(shuffled(total, lastIndex));
      return;
    }
    const next = [...remaining];
    const index = next.pop()!;
    save(next);
    setLastIndex(index);
    setPick({ kind: "note", index, key: Date.now() });
  };

  const read = remaining ? total - remaining.length : 0;

  return (
    <section
      aria-labelledby="jar-title"
      className="relative px-5 py-24 sm:py-32"
      style={{ background: "linear-gradient(180deg, rgba(245,221,224,0) 0%, rgba(245,221,224,0.35) 45%, rgba(245,221,224,0) 100%)" }}
    >
      <ChapterHeading id="jar-title" number={number} {...jar} />

      <div className="mx-auto mt-12 grid max-w-4xl items-center gap-10 md:grid-cols-[auto_1fr] md:gap-16">
        <Reveal className="flex flex-col items-center">
          <motion.div animate={controls} style={{ originY: 1 }}>
            <GlassJar className="w-44 sm:w-52" count={remaining ? remaining.length : total} />
          </motion.div>
          <SoftButton className="mt-6" onClick={pickNote} disabled={!remaining || total === 0}>
            {jar.buttonLabel}
          </SoftButton>
          <p className="text-ink-soft mt-3 text-sm" aria-live="polite">
            {remaining && read > 0 ? `${read} of ${total} little notes read` : `${total} little notes inside`}
          </p>
        </Reveal>

        <div className="flex min-h-[14rem] items-center justify-center" aria-live="polite">
          <AnimatePresence mode="wait">
            {pick ? (
              <motion.div
                key={pick.key}
                className="paper relative w-full max-w-sm rounded-[3px] px-8 pt-10 pb-8 text-center"
                initial={{ opacity: 0, y: 40, scale: 0.85, rotate: -6 }}
                animate={{ opacity: 1, y: 0, scale: 1, rotate: -1.2 }}
                exit={{ opacity: 0, y: -16, rotate: 2 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* fold creases */}
                <span aria-hidden="true" className="bg-gold/20 absolute inset-x-6 top-1/3 h-px" />
                <span aria-hidden="true" className="bg-gold/20 absolute inset-x-6 top-2/3 h-px" />
                <span aria-hidden="true" className="bg-lotus absolute -top-2 left-1/2 h-5 w-14 -translate-x-1/2 rotate-[-4deg] opacity-60" />
                <p className="font-heading text-ink relative text-[1.45rem] leading-snug italic">
                  {pick.kind === "note" ? jar.notes[pick.index] : jar.emptyMessage}
                </p>
              </motion.div>
            ) : (
              <motion.p
                key="placeholder"
                className="font-hand text-ink-soft text-center text-xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                a little note is waiting to be unfolded…
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
