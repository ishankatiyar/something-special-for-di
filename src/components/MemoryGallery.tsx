"use client";

import { content } from "@/content/personal-content";
import { ChapterHeading } from "./ui/ChapterHeading";
import { Reveal } from "./ui/Reveal";

const TILTS = [-2.5, 1.8, -1.2, 2.6, -2, 1.2];

/** Chapter 7 — Our Little Memories. Hidden automatically when no memories are configured. */
export function MemoryGallery({ number }: { number: number }) {
  const { memories } = content;
  if (memories.items.length === 0) return null;

  return (
    <section aria-labelledby="memories-title" className="relative px-5 py-24 sm:py-32">
      <ChapterHeading id="memories-title" number={number} {...memories} />

      <ul className="mx-auto mt-14 flex max-w-5xl flex-wrap justify-center gap-x-8 gap-y-12">
        {memories.items.map((memory, i) => {
          const tilt = TILTS[i % TILTS.length];
          return (
            <li key={memory.id} className="w-full max-w-[17rem]" style={{ transform: `rotate(${tilt}deg)` }}>
              <Reveal delay={(i % 3) * 0.1}>
                <figure className="relative bg-white p-3 pb-4 shadow-[0_14px_34px_-16px_rgba(89,70,59,0.45)]">
                  {/* washi tape */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 h-6 w-20 opacity-70"
                    style={{
                      transform: `translateX(-50%) rotate(${-tilt * 1.5}deg)`,
                      background: i % 2 ? "rgba(168,181,162,0.6)" : "rgba(232,180,188,0.6)",
                    }}
                  />
                  {memory.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={memory.image.src}
                      alt={memory.image.alt}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full bg-ivory-deep object-cover"
                    />
                  ) : (
                    <div className="paper flex aspect-[4/5] w-full items-center justify-center p-6">
                      <p className="font-hand text-ink text-center text-2xl leading-snug">{memory.caption}</p>
                    </div>
                  )}
                  <figcaption className="px-1 pt-3">
                    {memory.image && <p className="font-hand text-ink text-[1.35rem] leading-snug">{memory.caption}</p>}
                    {memory.date && <p className="text-gold-deep mt-0.5 text-xs tracking-[0.15em] uppercase">{memory.date}</p>}
                    {memory.description && (
                      <p className="text-ink-soft mt-2 text-[0.95rem] leading-relaxed">{memory.description}</p>
                    )}
                  </figcaption>
                </figure>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
