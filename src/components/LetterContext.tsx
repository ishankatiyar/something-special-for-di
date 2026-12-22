"use client";

import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import type { LetterCard } from "@/content/types";
import { LetterReveal } from "./LetterReveal";

interface LetterApi {
  openLetter: (card: LetterCard, options?: { onClose?: () => void }) => void;
}

const LetterContext = createContext<LetterApi>({ openLetter: () => {} });

/** One shared letter dialog for the whole experience. */
export function LetterProvider({ children }: { children: ReactNode }) {
  const [card, setCard] = useState<LetterCard | null>(null);
  const onCloseRef = useRef<(() => void) | undefined>(undefined);

  const openLetter = useCallback<LetterApi["openLetter"]>((next, options) => {
    onCloseRef.current = options?.onClose;
    setCard(next);
  }, []);

  const handleClose = useCallback(() => {
    const callback = onCloseRef.current;
    onCloseRef.current = undefined;
    setCard(null);
    callback?.();
  }, []);

  return (
    <LetterContext.Provider value={{ openLetter }}>
      {children}
      <LetterReveal card={card} onClose={handleClose} />
    </LetterContext.Provider>
  );
}

export const useLetter = () => useContext(LetterContext);
