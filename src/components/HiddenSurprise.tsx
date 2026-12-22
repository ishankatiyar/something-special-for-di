"use client";

import type { ReactNode } from "react";
import type { LetterCard } from "@/content/types";
import { useLetter } from "./LetterContext";

interface Props {
  card: LetterCard;
  /** Read aloud by screen readers — keep it poetic, not "Easter egg". */
  label: string;
  children: ReactNode;
  className?: string;
  onOpen?: () => void;
}

/**
 * A small, quietly placed element that reveals a hidden letter.
 * It is a real button, so it can also be found with a keyboard.
 */
export function HiddenSurprise({ card, label, children, className = "", onOpen }: Props) {
  const { openLetter } = useLetter();
  return (
    <button
      type="button"
      aria-label={label}
      aria-haspopup="dialog"
      onClick={() => {
        onOpen?.();
        openLetter(card);
      }}
      className={`group flex min-h-11 min-w-11 items-center justify-center rounded-full transition-transform duration-700 hover:scale-110 ${className}`}
    >
      {children}
    </button>
  );
}
