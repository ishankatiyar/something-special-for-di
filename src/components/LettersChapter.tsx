"use client";

import { content } from "@/content/personal-content";
import { useOpenedSet } from "@/lib/storage";
import { EmotionalEnvelope } from "./EmotionalEnvelope";
import { useLetter } from "./LetterContext";
import { ChapterHeading } from "./ui/ChapterHeading";
import { Reveal } from "./ui/Reveal";

// Letters scattered gently, as if laid out on a table.
const TILTS = [-3, 2.2, -1.4, 3, -2.4, 1.6, -0.8, 2.6];

/** Chapter 3 — Things I Never Say. */
export function LettersChapter({ number }: { number: number }) {
  const { letters } = content;
  const { openLetter } = useLetter();
  const { opened, markOpened } = useOpenedSet("opened-letters");

  return (
    <section aria-labelledby="letters-title" className="relative px-5 py-24 sm:py-32">
      <ChapterHeading id="letters-title" number={number} {...letters} />

      <ul className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-8 md:grid-cols-3 lg:grid-cols-4">
        {letters.cards.map((card, i) => (
          <li key={card.id} className={i % 2 ? "md:translate-y-6" : ""}>
            <Reveal delay={(i % 4) * 0.08}>
              <EmotionalEnvelope
                card={card}
                tilt={TILTS[i % TILTS.length]}
                wasOpened={opened.includes(card.id)}
                onOpen={(c, done) => {
                  markOpened(c.id);
                  openLetter(c, { onClose: done });
                }}
              />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
