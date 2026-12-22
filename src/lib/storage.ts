"use client";

import { useCallback, useEffect, useState } from "react";

/**
 * Tiny localStorage helpers. Only non-sensitive preferences are stored:
 * music on/off and which letters have already been opened.
 */
const PREFIX = "sakhi:";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    /* private mode / storage full — silently ignore */
  }
}

export function usePersistentState<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(fallback);

  // Read after mount so server and first client render match.
  useEffect(() => {
    setValue(read(key, fallback));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        write(key, resolved);
        return resolved;
      });
    },
    [key],
  );

  return [value, update] as const;
}

/** Remembers which cards (by id) have been opened. */
export function useOpenedSet(key: string) {
  const [ids, setIds] = usePersistentState<string[]>(key, []);
  const markOpened = useCallback(
    (id: string) => setIds((prev) => (prev.includes(id) ? prev : [...prev, id])),
    [setIds],
  );
  return { opened: ids, markOpened };
}
