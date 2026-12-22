"use client";

import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useEffect, useState, type ComponentType } from "react";
import { content } from "@/content/personal-content";
import { ComfortCards } from "./ComfortCards";
import { FinalLetter } from "./FinalLetter";
import { FlowerOffering } from "./FlowerOffering";
import { LetterProvider } from "./LetterContext";
import { LettersChapter } from "./LettersChapter";
import { MemoryGallery } from "./MemoryGallery";
import { MessageJar } from "./MessageJar";
import { MusicPlayer, useMusic } from "./MusicPlayer";
import { PetalFall } from "./PetalFall";
import { PrayerTree } from "./PrayerTree";
import { SpiritualHero } from "./SpiritualHero";
import { VirtualHug } from "./VirtualHug";
import { WelcomeScreen } from "./WelcomeScreen";

type Chapter = { key: string; show: boolean; Component: ComponentType<{ number: number }> };

/**
 * The whole journey. Chapter numbers adjust automatically when a chapter
 * is switched off in personal-content.ts.
 */
const chapters: Chapter[] = [
  { key: "letters", show: content.sections.letters, Component: LettersChapter },
  { key: "prayers", show: content.sections.prayers, Component: PrayerTree },
  { key: "comfort", show: content.sections.comfort, Component: ComfortCards },
  { key: "jar", show: content.sections.jar && content.jar.notes.length > 0, Component: MessageJar },
  {
    key: "memories",
    show: content.sections.memories && content.memories.items.length > 0,
    Component: MemoryGallery,
  },
  { key: "offering", show: content.sections.offering, Component: FlowerOffering },
  { key: "hug", show: content.sections.hug, Component: VirtualHug },
];

export function Experience() {
  const [opened, setOpened] = useState(false);
  const [petals, setPetals] = useState(false);
  const music = useMusic();

  // Keep the page still while the welcome screen is showing.
  useEffect(() => {
    document.documentElement.style.overflow = opened ? "" : "hidden";
  }, [opened]);

  useEffect(() => {
    if (!petals) return;
    const t = setTimeout(() => setPetals(false), 14000);
    return () => clearTimeout(t);
  }, [petals]);

  const open = () => {
    // Start the music inside this tap — phones block sound started any later.
    music.startOnOpen();
    window.scrollTo(0, 0);
    setOpened(true);
    setPetals(true);
  };

  const visible = chapters.filter((c) => c.show);

  return (
    <MotionConfig reducedMotion="user">
      <LetterProvider>
        <AnimatePresence>{!opened && <WelcomeScreen key="welcome" onOpen={open} />}</AnimatePresence>

        {opened && (
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.6, delay: 0.3 }}
          >
            <SpiritualHero />
            <div id="chapters" className="scroll-mt-4">
              {visible.map(({ key, Component }, i) => (
                <Component key={key} number={i + 3} />
              ))}
            </div>
            <FinalLetter number={visible.length + 3} />
          </motion.main>
        )}

        {petals && <PetalFall />}
        <MusicPlayer visible={opened} playing={music.playing} onToggle={music.toggle} />
      </LetterProvider>
    </MotionConfig>
  );
}
