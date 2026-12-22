"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { content } from "@/content/personal-content";
import { HiddenSurprise } from "./HiddenSurprise";
import { ChapterHeading } from "./ui/ChapterHeading";
import { Prose, toParagraphs } from "./ui/Prose";

const ease = [0.22, 1, 0.36, 1] as const;

const STARS: [number, number, number][] = [
  [8, 12, 1.2], [18, 28, 0.8], [27, 8, 1], [40, 18, 0.7], [55, 6, 1.1], [63, 24, 0.8],
  [78, 32, 0.9], [88, 10, 1.2], [93, 26, 0.7], [12, 40, 0.7], [47, 34, 0.9], [70, 44, 0.6],
];

function Moonlight() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* sky: from the ivory day into a quiet Vrindavan evening */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #FAF7F0 0px, #EADBD6 80px, #9FB0AA 180px, #3E6463 290px, #26404A 640px, #1F2F3A 100%)",
        }}
      />
      {/* moon */}
      <div className="absolute top-[13rem] right-[10%] sm:right-[16%]">
        <div className="glow absolute -inset-16 rounded-full" style={{ background: "radial-gradient(circle, rgba(255,244,220,0.35), rgba(255,244,220,0) 70%)" }} />
        <div className="relative size-16 rounded-full sm:size-20" style={{ background: "radial-gradient(circle at 38% 38%, #FFFBEF, #F3E6C8 70%, #E6D3AA)" }} />
      </div>
      {/* stars */}
      <div className="absolute inset-x-0 top-[16rem] h-[36rem]">
        {STARS.map(([x, y, r], i) => (
          <span
            key={i}
            className="absolute rounded-full bg-[#FFF8E6]"
            style={{ left: `${x}%`, top: `${y * 2}%`, width: r * 2.5, height: r * 2.5, opacity: 0.45 + (i % 3) * 0.15 }}
          />
        ))}
      </div>
      {/* Yamuna at night, with resting lotuses */}
      <svg className="absolute inset-x-0 bottom-0 h-40 w-full" viewBox="0 0 800 160" preserveAspectRatio="xMidYMax slice">
        <path d="M0 60 C 160 44, 300 72, 420 60 C 560 46, 680 70, 800 56 L800 160 L0 160 Z" fill="#18262F" />
        <g stroke="#E6D3AA" strokeOpacity="0.3" strokeWidth="1.2" fill="none" strokeLinecap="round">
          <path d="M560 92 q 16 -4 32 0 t 32 0" />
          <path d="M600 112 q 14 -4 28 0 t 28 0" />
          <path d="M120 100 q 16 -4 32 0 t 32 0" />
        </g>
        {[[200, 86], [340, 104], [700, 96]].map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y})`} opacity="0.8">
            <ellipse cx="0" cy="3" rx="16" ry="3.5" fill="#3E6463" />
            <path d="M0 2 C -6 -2, -5 -10, 0 -13 C 5 -10, 6 -2, 0 2 Z" fill="#E8B4BC" />
            <path d="M0 2 C -10 0, -12 -6, -9 -9 C -5 -6, -2 -2, 0 2 Z" fill="#D99BA5" />
            <path d="M0 2 C 10 0, 12 -6, 9 -9 C 5 -6, 2 -2, 0 2 Z" fill="#D99BA5" />
          </g>
        ))}
      </svg>
    </div>
  );
}

/** Chapter 10 — One Last Thing, Pyari Di ✨ */
export function FinalLetter({ number }: { number: number }) {
  const { finalLetter, hidden, sections } = content;
  const [finished, setFinished] = useState(false);
  const [diyaLit, setDiyaLit] = useState(false);
  const paragraphs = toParagraphs(finalLetter.letter);

  return (
    <section aria-labelledby="final-title" className="relative overflow-hidden px-5 pt-[20rem] pb-16">
      <Moonlight />

      <div className="relative">
        <ChapterHeading
          id="final-title"
          number={number}
          eyebrow={finalLetter.eyebrow}
          title={finalLetter.title}
          intro={finalLetter.intro}
          tone="dark"
        />

        <article className="paper floral-frame relative mx-auto mt-12 max-w-xl rounded-md px-7 py-12 sm:px-14 sm:py-16">
          {paragraphs.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12, filter: "blur(3px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 1.4, ease, delay: 0.15 }}
            >
              <Prose
                text={p}
                className={
                  i === 0
                    ? "font-hand text-teal mb-6 text-[1.7rem]"
                    : "text-ink mb-5 text-[1.06rem] leading-[1.9] sm:text-[1.1rem]"
                }
                paragraphClassName=""
              />
            </motion.div>
          ))}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.6, ease, delay: 0.3 }}
            onAnimationComplete={() => setFinished(true)}
          >
            <Prose
              text={finalLetter.signature}
              className="font-hand text-teal mt-8 text-right text-[1.7rem] leading-snug"
              paragraphClassName=""
            />
          </motion.div>
        </article>

        <motion.div
          className="mx-auto mt-20 max-w-xl text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 0.3 }}
        >
          <p className="font-deva text-ivory text-[2.2rem] sm:text-[2.6rem]" lang="hi">
            {finalLetter.closing}
          </p>

          {/* the final surprise: a small diya, appearing once the letter is read */}
          {sections.hiddenSurprises && (
            <AnimatePresence>
              {finished && (
                <motion.div
                  className="mt-10 flex flex-col items-center"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1.6, delay: 1 }}
                >
                  <HiddenSurprise
                    card={hidden.afterFinal}
                    label={hidden.afterFinal.triggerLabel}
                    onOpen={() => setDiyaLit(true)}
                    className="size-16"
                  >
                    <svg viewBox="0 0 40 40" className="size-14" aria-hidden="true">
                      {diyaLit && <ellipse cx="20" cy="14" rx="9" ry="12" fill="#F6D58E" opacity="0.35" className="glow" />}
                      <path
                        d="M20 6 C 16 12, 17 18, 20 20 C 23 18, 24 12, 20 6 Z"
                        fill={diyaLit ? "#E9B95A" : "#E6D3AA"}
                        opacity={diyaLit ? 1 : 0.35}
                        className="transition-all duration-1000"
                      />
                      {diyaLit && <path d="M20 11 C 18.5 14, 19 17, 20 18 C 21 17, 21.5 14, 20 11 Z" fill="#FFF3D2" />}
                      <path d="M6 24 C 10 34, 30 34, 34 24 Z" fill="#C5A46D" />
                      <path d="M6 24 H34" stroke="#8F6F3A" strokeWidth="1" />
                    </svg>
                  </HiddenSurprise>
                  <span className="font-hand text-ivory/75 mt-1 text-lg" aria-hidden="true">
                    {hidden.afterFinal.triggerLabel.toLowerCase()}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </motion.div>

        <footer className="relative mx-auto mt-24 flex max-w-xl flex-col items-center pb-24 text-center sm:pb-28">
          <p className="text-ivory/80 text-sm leading-relaxed italic">{finalLetter.footer}</p>
          {sections.hiddenSurprises && (
            <HiddenSurprise card={hidden.footerNote} label="A tiny folded note" className="mt-3">
              <svg viewBox="0 0 24 18" className="h-3.5 w-5 opacity-60 transition-opacity group-hover:opacity-100" aria-hidden="true">
                <rect x="1" y="1" width="22" height="16" rx="1.5" fill="#F5DDE0" />
                <path d="M1 1 L12 10 L23 1" stroke="#B9707C" strokeWidth="1" fill="none" />
              </svg>
            </HiddenSurprise>
          )}
        </footer>
      </div>
    </section>
  );
}
