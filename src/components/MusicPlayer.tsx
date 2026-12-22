"use client";

import { AnimatePresence, motion } from "motion/react";
import { Music2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { content } from "@/content/personal-content";
import { BansuriSynth, FileAudio, type MusicEngine } from "@/lib/bansuri";
import { usePersistentState } from "@/lib/storage";

/**
 * Music state for the whole experience.
 *
 * Phones only allow sound to start inside a tap, so `startOnOpen` and
 * `toggle` must be called directly from a click handler (the "Open Your
 * Surprise" button and the music button), never from an effect.
 */
export function useMusic() {
  const { music } = content;
  // Her last choice is remembered; on her first visit it follows `music.autoPlay`.
  const [wantsMusic, setWantsMusic] = usePersistentState("music-on", music.autoPlay);
  const [playing, setPlaying] = useState(false);
  const engineRef = useRef<MusicEngine | null>(null);

  const engine = () => {
    if (!engineRef.current) {
      engineRef.current = music.src ? new FileAudio(music.src) : new BansuriSynth();
    }
    return engineRef.current;
  };

  const play = () => {
    engine()
      .start(music.volume)
      .then(() => setPlaying(true))
      // If the browser still blocks it, the button simply stays off.
      .catch(() => setPlaying(false));
  };

  /** Call from the "Open Your Surprise" click. */
  const startOnOpen = () => {
    if (music.enabled && wantsMusic) play();
  };

  /** Call from the music button's click. */
  const toggle = () => {
    if (playing) {
      engine().stop();
      setPlaying(false);
      setWantsMusic(false);
    } else {
      play();
      setWantsMusic(true);
    }
  };

  useEffect(
    () => () => {
      engineRef.current?.dispose();
      engineRef.current = null;
    },
    [],
  );

  return { playing, startOnOpen, toggle };
}

interface Props {
  visible: boolean;
  playing: boolean;
  onToggle: () => void;
}

/** A small, elegant music button in the corner. */
export function MusicPlayer({ visible, playing, onToggle }: Props) {
  const { music } = content;
  const [showTip, setShowTip] = useState(false);

  // A quiet hint that music exists, shown only if it isn't already playing.
  useEffect(() => {
    if (!visible) return;
    const show = setTimeout(() => setShowTip(true), 2500);
    const hide = setTimeout(() => setShowTip(false), 9500);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, [visible]);

  if (!music.enabled) return null;

  const label = playing ? `Pause music (${music.label})` : `Play music (${music.label})`;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed right-4 bottom-4 z-40 flex items-center gap-3 sm:right-6 sm:bottom-6"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <AnimatePresence>
            {showTip && !playing && (
              <motion.p
                className="paper font-hand text-ink rounded-full px-4 py-2 text-lg"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.8 }}
                aria-hidden="true"
              >
                a little bansuri, if you like
              </motion.p>
            )}
          </AnimatePresence>
          <button
            type="button"
            onClick={() => {
              setShowTip(false);
              onToggle();
            }}
            aria-label={label}
            aria-pressed={playing}
            title={music.credit ? `${music.label} — ${music.credit}` : music.label}
            className={`flex size-12 items-center justify-center rounded-full border backdrop-blur transition-all duration-500 ${
              playing
                ? "border-teal bg-teal text-ivory shadow-[0_8px_24px_-10px_rgba(50,107,104,0.8)]"
                : "border-gold/60 bg-ivory/85 text-ink hover:border-gold"
            }`}
          >
            {playing ? (
              <Music2 className="size-5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <VolumeX className="size-5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
