"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { content } from "@/content/personal-content";
import { HiddenSurprise } from "./HiddenSurprise";
import { Lotus } from "./illustrations/Lotus";
import { ChapterHeading } from "./ui/ChapterHeading";
import { Prose } from "./ui/Prose";
import { Reveal } from "./ui/Reveal";

/** Chapter 5 — For the Days You Need a Little Love. Each lotus blooms to reveal its note. */
export function ComfortCards({ number }: { number: number }) {
  const { comfort, signature, hidden, sections } = content;
  const [openId, setOpenId] = useState<string | null>(null);
  const ease = [0.22, 1, 0.36, 1] as const;

  return (
    <section aria-labelledby="comfort-title" className="relative px-5 py-24 sm:py-32">
      <ChapterHeading id="comfort-title" number={number} {...comfort} />

      <ul className="mx-auto mt-14 max-w-2xl">
        {comfort.cards.map((card, i) => {
          const isOpen = openId === card.id;
          const panelId = `comfort-panel-${card.id}`;
          const buttonId = `comfort-button-${card.id}`;
          return (
            <li key={card.id} className="border-gold/30 border-b first:border-t">
              <Reveal delay={Math.min(i, 4) * 0.06} y={10}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : card.id)}
                    className="group flex min-h-16 w-full items-center gap-4 px-1 py-3 text-left sm:gap-6"
                  >
                    <Lotus open={isOpen} className="h-11 w-14 shrink-0 transition-transform duration-700 group-hover:-translate-y-0.5" />
                    <span
                      className={`font-heading text-[1.25rem] leading-snug transition-colors duration-500 sm:text-[1.4rem] ${
                        isOpen ? "text-teal" : "text-ink group-hover:text-teal"
                      }`}
                    >
                      {card.title}
                    </span>
                  </button>
                </h3>
              </Reveal>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.7, ease }}
                    className="overflow-hidden"
                  >
                    <div className="paper floral-frame mx-1 mb-6 rounded-md px-7 py-9 sm:ml-20 sm:px-10">
                      <Prose text={card.message} className="text-ink text-[1.04rem] leading-[1.85]" />
                      <Prose
                        text={card.signature ?? `${signature.closing}\n${signature.name}`}
                        className="font-hand text-teal mt-6 text-right text-2xl leading-snug"
                        paragraphClassName=""
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>

      {sections.hiddenSurprises && (
        <div className="mx-auto mt-10 flex max-w-2xl justify-end pr-2">
          <HiddenSurprise card={hidden.lotus} label="A small lotus floating on its own">
            <Lotus className="h-7 w-9 opacity-70 transition-opacity duration-700 group-hover:opacity-100" withLeaf />
          </HiddenSurprise>
        </div>
      )}
    </section>
  );
}
