"use client";

import { motion } from "motion/react";
import { content } from "@/content/personal-content";
import { FloralArch } from "./illustrations/FloralArch";
import { PeacockFeather } from "./illustrations/PeacockFeather";
import { SoftButton } from "./ui/SoftButton";

/** Chapter 1 — A Little Surprise for You. */
export function WelcomeScreen({ onOpen }: { onOpen: () => void }) {
  const { welcome } = content;
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <motion.div
      className="bg-ivory fixed inset-0 z-50 flex items-center justify-center overflow-hidden px-6"
      style={{ backgroundImage: "var(--paper-noise)" }}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.4, ease } }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-greeting"
    >
      {/* soft warm light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-70"
        style={{ background: "radial-gradient(circle, rgba(245,221,224,0.55) 0%, rgba(250,247,240,0) 65%)" }}
      />

      <div className="relative flex h-[min(92svh,42rem)] w-full max-w-[25rem] flex-col items-center justify-end">
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, ease }}
        >
          <FloralArch className="h-full w-full" height={620} />
        </motion.div>

        <div className="relative z-10 flex flex-col items-center px-[14%] pb-[10%] text-center">
          <motion.div
            initial={{ opacity: 0, y: -8, rotate: -24 }}
            animate={{ opacity: 1, y: 0, rotate: -16 }}
            transition={{ duration: 2.2, ease, delay: 0.5 }}
          >
            <PeacockFeather className="h-16 w-6 sm:h-24 sm:w-8" />
          </motion.div>

          <motion.h1
            id="welcome-greeting"
            className="font-heading text-ink mt-3 text-[1.8rem] leading-tight font-medium sm:text-[2.3rem]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, ease, delay: 0.9 }}
          >
            {welcome.greeting}
          </motion.h1>

          <motion.p
            className="text-ink-soft mt-4 text-[0.97rem] leading-relaxed sm:text-[1.02rem]"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.6, ease, delay: 1.5 }}
          >
            {welcome.message}
          </motion.p>

          <motion.div
            className="mt-7"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease, delay: 2.3 }}
          >
            <SoftButton onClick={onOpen}>
              {welcome.buttonLabel}
            </SoftButton>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
