/**
 * ──────────────────────────────────────────────────────────────────────────
 *  SHREEJI KI PYARI SAKHI — everything she will read lives in this file.
 * ──────────────────────────────────────────────────────────────────────────
 *
 *  How to write here:
 *  • Text between back-ticks ( ` ` ) can span many lines.
 *  • Leave an EMPTY line between paragraphs.
 *  • A single line break inside a paragraph is kept as a line break.
 *  • ${nickname} is automatically replaced with "Pyari Di ✨".
 *  • Add as many cards / notes / prayers as you like — just copy a block,
 *    give it a new unique `id`, and change the words. Reorder by moving
 *    blocks up or down. Remove by deleting a block.
 *
 *  Lines marked  ✍️ SAMPLE  are placeholders written for you to replace
 *  with your own feelings. Text inside [square brackets] is a prompt that
 *  MUST be replaced — nothing personal has been invented on your behalf.
 */

import type { SiteContent } from "./types";

const nickname = "Pyari Di ✨";
const title = "Shreeji Ki Pyari Sakhi";

export const content: SiteContent = {
  sister: {
    name: "[Her name]", // ✍️ Only used if you write it somewhere yourself.
    nickname,
  },

  site: {
    title,
    subtitle:
      "Some feelings are too precious for ordinary words, so I made a little world to hold them.",
    shareDescription: "A little corner of Vrindavan, made with love.",
  },

  signature: {
    closing: "With love,",
    name: "Your little ishu",
  },

  /* ─────────────── Chapter 1 · A Little Surprise for You ─────────────── */
  welcome: {
    greeting: `Radhe Radhe, ${nickname}`,
    message:
      "There is a little something waiting for you. Something made with a lot of love, a few unspoken emotions, and the blessings of Kanha and Shreeji.",
    buttonLabel: "Open Your Surprise",
  },

  /* ─────────────── Chapter 2 · Shreeji Ki Pyari Sakhi ─────────────── */
  hero: {
    subtitle:
      "Some feelings are too precious for ordinary words, so I made a little world to hold them.",
    introduction:
      "Sometimes, Kanha brings certain people into our lives without telling us how precious they are going to become. Perhaps you are one of those little blessings in mine.",
    scrollHint: "Walk a little further",
  },

  /* ─────────────── Chapter 3 · Things I Never Say ─────────────── */
  letters: {
    eyebrow: "Sealed with love",
    title: "Things I Never Say",
    intro: "A few letters I wrote but never quite knew how to hand to you. Open them whenever you like.",
    cards: [
      {
        id: "why-you-are-special", // ✍️ SAMPLE
        title: "Why You Are Special",
        icon: "sparkles",
        message: `${nickname},

You have a way of making ordinary days feel softer. You notice things other people miss, and you care about people in ways they never even see.

[Replace this with your own reasons — the little things only you know about her.]`,
      },
      {
        id: "things-i-never-tell-you", // ✍️ SAMPLE
        title: "Things I Never Tell You",
        icon: "mail",
        message: `${nickname},

I don't say it often — maybe I never say it at all — but I look up to you more than you know.

When I am unsure, I think about how you would handle it. When I am proud of something, a part of me wants you to be the first to know.

[Write the things you keep in your heart and never say out loud.]`,
      },
      {
        id: "thank-you", // ✍️ SAMPLE
        title: `Thank You, ${nickname}`,
        icon: "heart",
        message: `${nickname},

Thank you for every time you listened without judging, every time you worried about me quietly, and every time you made things easier without telling anyone.

Thank you for being you.

[Add the specific moments you are grateful for.]`,
      },
      {
        id: "what-your-presence-means", // ✍️ SAMPLE
        title: "What Your Presence Means to Me",
        icon: "home",
        message: `${nickname},

Your presence feels like home. Not a place — a feeling. The feeling that someone is on my side, no matter what.

[Tell her what her presence means to you, in your own words.]`,
      },
      {
        id: "little-things-i-appreciate", // ✍️ SAMPLE
        title: "Little Things I Appreciate About You",
        icon: "flower",
        message: `${nickname},

A small list, in no particular order:

[The way you…]
[How you always…]
[That one thing you do when…]

There are many more. I am still collecting them.`,
      },
      {
        id: "things-i-wish-you-knew", // ✍️ SAMPLE
        title: "Things I Wish You Knew",
        icon: "feather",
        message: `${nickname},

I wish you knew how often you are thought of with love — on days when you feel unseen, too.

I wish you knew that you don't have to carry everything alone.

[Write what you wish she knew.]`,
      },
      {
        id: "my-favourite-memories", // ✍️ SAMPLE — please write real memories here
        title: "My Favourite Memories",
        icon: "star",
        message: `${nickname},

[Write about a memory with her that you hold close — where you were, what happened, why it stayed with you.]

[Another little memory…]

[And one more, if your heart wants to.]`,
      },
      {
        id: "a-promise-from-me", // ✍️ SAMPLE
        title: "A Promise From Me",
        icon: "hand",
        message: `${nickname},

I promise to be there — on the good days, and especially on the difficult ones.

I promise to keep trying to say the things I usually keep inside.

[Add your own promise.]`,
      },
    ],
  },

  /* ─────────────── Chapter 4 · My Prayers for You ─────────────── */
  prayers: {
    eyebrow: "Under the Kadamba tree",
    title: "My Prayers for You",
    intro: "I tied a few little prayers to the branches of a Kadamba tree in Vrindavan. Each one is for you.",
    hint: "Touch a note to read the prayer",
    notes: [
      { id: "p1", prayer: "May Shreeji always keep you close to her heart." },
      { id: "p2", prayer: "May Kanha protect your smile." },
      { id: "p3", prayer: "May your heart always find peace." },
      { id: "p4", prayer: "May you receive the love you so freely give to others." },
      { id: "p5", prayer: "May your difficult days bring you closer to Shreeji." },
      { id: "p6", prayer: "May you never feel alone in your journey." },
    ],
  },

  /* ─────────────── Chapter 5 · For the Days You Need a Little Love ─────────────── */
  comfort: {
    eyebrow: "Keep these for later",
    title: "For the Days You Need a Little Love",
    intro: `These are not for today, ${nickname}. They are for the days that need them.`,
    cards: [
      {
        id: "open-when-sad", // ✍️ SAMPLE
        title: "Open When You Feel Sad",
        icon: "cloud",
        message: `${nickname},

It is okay to be sad. You don't have to fix it right now, or explain it to anyone.

Just know that somewhere, someone is holding you in his heart and quietly wishing your heart some rest.

Shreeji sees every tear. None of them go unnoticed.`,
      },
      {
        id: "open-when-alone", // ✍️ SAMPLE
        title: "Open When You Feel Alone",
        icon: "moon",
        message: `${nickname},

You are not alone. Not even a little bit.

Kanha walks beside you, and so do I — even when I am far away, even when I am quiet.

Call me. Or don't — just read this again and know I meant every word.`,
      },
      {
        id: "open-when-exhausted", // ✍️ SAMPLE
        title: "Open When You Feel Exhausted",
        icon: "leaf",
        message: `${nickname},

You have been carrying so much. Please put some of it down for a while.

Rest is not something you have to earn. Drink some water. Close your eyes. The world can wait for a little while.`,
      },
      {
        id: "open-when-doubt", // ✍️ SAMPLE
        title: "Open When You Doubt Yourself",
        icon: "star",
        message: `${nickname},

If only you could see yourself the way I see you.

You are far more capable, far kinder and far stronger than the voice in your head is telling you right now.

[Add something specific she has done that you are proud of.]`,
      },
      {
        id: "open-when-miss-someone", // ✍️ SAMPLE
        title: "Open When You Miss Someone",
        icon: "feather",
        message: `${nickname},

Missing someone is just love that hasn't found where to go yet.

Let it go to Kanha for now. He keeps everything safe — every person, every memory, every feeling.`,
      },
      {
        id: "open-when-heavy", // ✍️ SAMPLE
        title: "Open When Life Feels Heavy",
        icon: "lotus",
        message: `${nickname},

A lotus grows in muddy water and still opens towards the light. You don't have to bloom today. You only have to keep going, gently.

This, too, will pass. And I'll be here when it does.`,
      },
      {
        id: "open-when-need-smile", // ✍️ SAMPLE
        title: "Open When You Need a Smile",
        icon: "smile",
        message: `${nickname},

[Write an inside joke, a funny memory, or something silly only the two of you understand.]

There. I know you smiled, even a little.`,
      },
      {
        id: "open-when-need-hug", // ✍️ SAMPLE
        title: "Open When You Need a Hug",
        icon: "heart",
        message: `${nickname},

Consider this a very long, very tight hug. The kind where neither of us lets go first.

Now go and ask for a real one — I owe you many.`,
      },
    ],
  },

  /* ─────────────── Chapter 6 · A Jar Full of Little Reasons ─────────────── */
  jar: {
    eyebrow: "Folded and kept for you",
    title: "A Jar Full of Little Reasons",
    intro: "A jar of tiny folded notes — reasons, thoughts and small prayers. Pick one whenever you like.",
    buttonLabel: "Pick a Little Note",
    emptyMessage: "You have read every little note for now. I'll fold them all back in for you.",
    // ✍️ SAMPLE — add as many as you like. One note per line in quotes.
    notes: [
      "Because you care for people even when no one is watching.",
      "Because your laugh makes a room feel lighter.",
      "May Shreeji fill your day with small, quiet joys.",
      "Because you are stronger than you give yourself credit for.",
      "Because you always remember the little things.",
      "May Kanha make every road you walk a little softer.",
      "Because you forgive more easily than most people ever learn to.",
      "Because you are my favourite person to talk to about nothing.",
      "May you always have someone who looks after you the way you look after others.",
      "Because the world is kinder with you in it.",
      "[Add your own reason here.]",
    ],
  },

  /* ─────────────── Chapter 7 · Our Little Memories ─────────────── */
  memories: {
    eyebrow: "Kept close",
    title: "Our Little Memories",
    intro: "A few moments I never want either of us to forget.",
    // This chapter stays hidden until you add at least one memory.
    // Put photos in  public/photos/  and add entries like the example below.
    items: [
      // {
      //   id: "memory-1",
      //   image: { src: "/photos/example.jpg", alt: "The two of us at …" },
      //   caption: "That evening at …",
      //   date: "Diwali 2023",
      //   description: "Why this moment matters to me…",
      // },
    ],
  },

  /* ─────────────── Chapter 8 · A Flower for Shreeji ─────────────── */
  offering: {
    eyebrow: "At Their lotus feet",
    title: "A Flower for Shreeji",
    intro: "Offer a little lotus to Kanha and Shreeji. They are always listening.",
    buttonLabel: "Offer a Flower",
    againLabel: "Offer another flower",
    prayer: `Hey Shreeji, hey Kanha,

Please keep my ${nickname} in your gentle care. Fill her days with peace, her heart with joy, and her path with people who love her the way she deserves.

Whatever she silently asks of you, please give it to her — and a little more.`,
  },

  /* ─────────────── Chapter 9 · A Little Hug From Me ─────────────── */
  hug: {
    eyebrow: "For no particular reason",
    title: "A Little Hug From Me",
    message: "Some days, words are not enough. So here is a little hug from me.",
    buttonLabel: "Sending You a Hug",
    againLabel: "One more hug",
    // ✍️ SAMPLE
    response: `Hug delivered, ${nickname}.

Hold on to it for as long as you need. And whenever you need another one, you know where to find me.`,
  },

  /* ─────────────── Chapter 10 · One Last Thing ─────────────── */
  finalLetter: {
    eyebrow: "Under the Vrindavan moon",
    title: `One Last Thing, ${nickname}`,
    letter: `${nickname},

I don't always know how to express what I feel. Sometimes, words fail me, and sometimes, I simply keep things in my heart.

So I made this little corner of the world for you, where I could leave all those unspoken emotions.

Whenever life feels a little heavy, whenever you need a smile, or whenever you simply want to feel appreciated, you can come back here.

This little Vrindavan will always be yours.

May Shreeji always keep you close to her heart, and may Kanha give you every happiness that your heart silently wishes for.`,
    signature: "With love,\nYour little brother.",
    closing: "राधे राधे 🤍",
    footer: `Made with love, especially for ${title}.`,
  },

  /* ─────────────── Hidden surprises ─────────────── */
  hidden: {
    peacockFeather: {
      id: "secret-peacock-feather", // ✍️ SAMPLE
      title: "You found Kanha's feather",
      icon: "feather",
      message: `${nickname},

Not everyone notices the small things. You always have.

So here is a small secret, just for you: [write a secret letter here].`,
    },
    lotus: {
      id: "secret-lotus", // ✍️ SAMPLE
      title: "A little lotus, just for you",
      icon: "lotus",
      message: `${nickname},

[Write an unexpected appreciation here — something you have never told her you admire.]`,
    },
    footerNote: {
      id: "secret-footer-note", // ✍️ SAMPLE
      title: "Psst…",
      icon: "mail",
      message: `You read all the way to the end. Of course you did. 🤍

[A tiny note to leave near the footer.]`,
    },
    afterFinal: {
      id: "secret-after-final", // ✍️ SAMPLE
      title: "One more little thing",
      triggerLabel: "Light the diya",
      icon: "sparkles",
      message: `${nickname},

I couldn't end it without one more thing.

[Your final surprise — a plan, a gift, a promise, or simply one more "thank you".]`,
    },
  },

  /* ─────────────── Music ─────────────── */
  music: {
    enabled: true,
    autoPlay: true, // starts when she opens the surprise; set false to let her choose
    src: "/music/bansuri.mp3",
    volume: 0.5,
    label: "Gentle bansuri",
  },

  /* ─────────────── Turn chapters on / off ─────────────── */
  sections: {
    letters: true,
    prayers: true,
    comfort: true,
    jar: true,
    memories: true,
    offering: true,
    hug: true,
    hiddenSurprises: true,
  },

  illustrations: {
    // radhaKrishna: { src: "/illustrations/radha-krishna.png", alt: "Radha Krishna in Vrindavan" },
  },
};
