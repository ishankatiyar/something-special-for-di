/**
 * Shapes of everything you can personalise in `personal-content.ts`.
 * You should never need to edit this file just to change words.
 */

/** Small line icons you can attach to cards. */
export type IconName =
  | "heart"
  | "lotus"
  | "feather"
  | "flower"
  | "sparkles"
  | "moon"
  | "sun"
  | "star"
  | "leaf"
  | "gift"
  | "smile"
  | "hand"
  | "mail"
  | "flute"
  | "cloud"
  | "home";

export interface ImageRef {
  /** Path inside /public, e.g. "/photos/diwali-2023.jpg" */
  src: string;
  /** Describe the picture in a few words (read aloud by screen readers). */
  alt: string;
}

/**
 * A letter card (Chapter 3), a comforting card (Chapter 5) or a hidden
 * surprise. Messages can be as long as you like; leave a blank line
 * between paragraphs.
 */
export interface LetterCard {
  /** Unique, never shown. Used to remember which letters were opened. */
  id: string;
  title: string;
  subtitle?: string;
  icon?: IconName;
  message: string;
  /** Overrides the default signature for this one letter. */
  signature?: string;
  image?: ImageRef;
}

export interface PrayerNote {
  id: string;
  /** Short text written on the hanging note before it is opened (optional). */
  label?: string;
  prayer: string;
}

export interface Memory {
  id: string;
  /** Optional photo. Without a photo the memory is shown as a handwritten card. */
  image?: ImageRef;
  /** A short handwritten caption. */
  caption: string;
  /** Free text: "Diwali 2023", "12 March 2021", "That summer"... */
  date?: string;
  description?: string;
}

export interface SectionText {
  /** Small line above the heading. */
  eyebrow?: string;
  title: string;
  intro?: string;
}

export interface MusicConfig {
  /** Show the music toggle at all. */
  enabled: boolean;
  /**
   * Start the music when she taps "Open Your Surprise".
   * If she turns it off, that choice is remembered for her next visit.
   */
  autoPlay: boolean;
  /**
   * Optional path to your own audio file in /public (e.g. "/music/bansuri.mp3").
   * Only use music you have permission to use.
   * When empty, a gentle bansuri-style melody is composed live in the browser
   * (no recording, no copyright concerns).
   */
  src?: string;
  /** 0 – 1 */
  volume: number;
  /** Shown as a tooltip / screen-reader label for the toggle. */
  label: string;
  /** Optional credit line for your own audio file. */
  credit?: string;
}

export interface SiteContent {
  sister: {
    /** Her real name — only used where you choose to use it. */
    name: string;
    /** How the website addresses her. */
    nickname: string;
  };

  site: {
    title: string;
    subtitle: string;
    /**
     * Generic text for link previews (WhatsApp, iMessage...). Keep it vague
     * so no personal letters are revealed in a preview.
     */
    shareDescription: string;
  };

  /** Default signature used under letters. */
  signature: {
    /** e.g. "Your little brother" */
    name: string;
    /** e.g. "With love," */
    closing: string;
  };

  welcome: {
    greeting: string;
    message: string;
    buttonLabel: string;
  };

  hero: {
    subtitle: string;
    introduction: string;
    scrollHint: string;
  };

  letters: SectionText & { cards: LetterCard[] };

  prayers: SectionText & { notes: PrayerNote[]; hint: string };

  comfort: SectionText & { cards: LetterCard[] };

  jar: SectionText & {
    buttonLabel: string;
    /** Shown once every note has been read in this visit. */
    emptyMessage: string;
    notes: string[];
  };

  memories: SectionText & { items: Memory[] };

  offering: SectionText & {
    buttonLabel: string;
    againLabel: string;
    prayer: string;
  };

  hug: SectionText & {
    message: string;
    buttonLabel: string;
    againLabel: string;
    response: string;
  };

  finalLetter: SectionText & {
    letter: string;
    signature: string;
    closing: string;
    footer: string;
  };

  hidden: {
    /** Behind a small peacock feather in the opening chapter. */
    peacockFeather: LetterCard;
    /** Behind a small lotus near the comforting cards. */
    lotus: LetterCard;
    /** A tiny folded note near the footer. */
    footerNote: LetterCard;
    /** Appears after the final letter has been read. */
    afterFinal: LetterCard & { triggerLabel: string };
  };

  music: MusicConfig;

  /** Turn whole chapters on or off. */
  sections: {
    letters: boolean;
    prayers: boolean;
    comfort: boolean;
    jar: boolean;
    /** Memories also hide automatically when `memories.items` is empty. */
    memories: boolean;
    offering: boolean;
    hug: boolean;
    hiddenSurprises: boolean;
  };

  illustrations: {
    /**
     * Optional artwork of Radha Krishna (a painting you own or have
     * permission to use). When empty, a hand-drawn symbolic illustration
     * — mor mukut, bansuri and lotus — is used instead.
     */
    radhaKrishna?: ImageRef;
  };
}
