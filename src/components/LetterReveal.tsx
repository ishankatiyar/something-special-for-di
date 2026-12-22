"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { content } from "@/content/personal-content";
import type { LetterCard } from "@/content/types";
import { CardIcon } from "./ui/CardIcon";
import { Ornament } from "./ui/ChapterHeading";
import { Prose } from "./ui/Prose";

interface Props {
  /** The letter to show, or null when closed. */
  card: LetterCard | null;
  onClose: () => void;
  /** Hide the default signature (e.g. for short notes). */
  hideSignature?: boolean;
}

/**
 * A handwritten letter in an accessible modal dialog.
 * Uses the native <dialog> element: focus is trapped inside, Escape closes it,
 * and focus returns to the envelope that opened it.
 */
export function LetterReveal({ card, onClose, hideSignature }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  // Keep the last card rendered while the dialog closes.
  const [lastCard, setLastCard] = useState<LetterCard | null>(card);
  const shown = card ?? lastCard;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (card) setLastCard(card);
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (card && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = "hidden";
      dialog.querySelector<HTMLElement>("[data-scroll]")?.scrollTo(0, 0);
      titleRef.current?.focus();
    } else if (!card && dialog.open) {
      dialog.close();
    }
  }, [card]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      document.documentElement.style.overflow = "";
      onCloseRef.current();
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  const signature = shown?.signature ?? `${content.signature.closing}\n${content.signature.name}`;

  return (
    <dialog
      ref={dialogRef}
      className="letter-dialog"
      aria-labelledby="letter-title"
      onClick={(e) => {
        // Clicking the dimmed backdrop folds the letter away.
        if (e.target === dialogRef.current) dialogRef.current?.close();
      }}
    >
      {shown && (
        <article className="paper floral-frame relative rounded-md">
          <div data-scroll className="scrollbar-thin max-h-[calc(100dvh-2rem)] overflow-y-auto px-7 pt-12 pb-10 sm:px-12 sm:pt-14">
            <div className="flex flex-col items-center text-center">
              <span className="bg-lotus-soft/70 text-lotus-deep flex size-11 items-center justify-center rounded-full">
                <CardIcon name={shown.icon} className="size-5" />
              </span>
              <h2
                id="letter-title"
                ref={titleRef}
                tabIndex={-1}
                className="font-heading text-ink mt-4 text-[1.75rem] leading-tight font-medium outline-none sm:text-3xl"
              >
                {shown.title}
              </h2>
              {shown.subtitle && <p className="text-ink-soft mt-1 italic">{shown.subtitle}</p>}
              <Ornament className="mt-3" />
            </div>

            {shown.image && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={shown.image.src}
                alt={shown.image.alt}
                loading="lazy"
                className="mx-auto mt-6 max-h-72 w-auto rounded-sm border-8 border-white shadow-md"
              />
            )}

            <Prose
              text={shown.message}
              className="text-ink mt-7 text-[1.06rem] leading-[1.85]"
              paragraphClassName="mb-5 last:mb-0"
            />

            {!hideSignature && (
              <Prose
                text={signature}
                className="font-hand text-teal mt-8 text-right text-2xl leading-snug"
                paragraphClassName=""
              />
            )}

            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="font-heading text-ink-soft hover:text-ink inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-base tracking-wide transition-colors"
              >
                Fold the letter
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close letter"
            className="text-ink-soft hover:text-ink absolute top-4 right-4 flex size-11 items-center justify-center rounded-full transition-colors hover:bg-lotus-soft/50"
          >
            <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </article>
      )}
    </dialog>
  );
}
