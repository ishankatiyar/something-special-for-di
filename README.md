# Shreeji Ki Pyari Sakhi 🪷

A small, quiet corner of Vrindavan — a personal gift website for Pyari Di ✨.

Built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4 and Motion for React.

---

## 1. Run it on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000. Every change you save appears instantly.

To check the final static build locally:

```bash
npm run build      # creates the out/ folder
npm start          # serves out/ at http://localhost:3000
```

---

## 2. Write your own words — `src/content/personal-content.ts`

**Everything she reads lives in this one file.** You never need to touch the components.

- Text inside back-ticks `` ` `` can span many lines.
- **Leave an empty line between paragraphs.** A single line break is kept as a line break.
- `${nickname}` is replaced with "Pyari Di ✨" automatically.
- Lines marked `✍️ SAMPLE` are placeholders. Anything in **[square brackets]** is a prompt you *must* replace. No memories, names or events have been invented for you.

Before you share the link, search the file for `[` and `SAMPLE` to make sure nothing is left over.

### Letters (Chapter 3), "Open when…" cards (Chapter 5) and hidden surprises

Each card looks like this:

```ts
{
  id: "why-you-are-special",        // unique, never shown
  title: "Why You Are Special",
  subtitle: "Optional small line",  // optional
  icon: "sparkles",                 // optional, see list below
  message: `Pyari Di ✨,

First paragraph…

Second paragraph…`,
  signature: "Always yours,\nYour little brother", // optional, overrides the default
  image: { src: "/photos/us.jpg", alt: "The two of us at…" }, // optional
},
```

- **Add**: copy a block, give it a new `id`, and change the words.
- **Remove**: delete the block.
- **Reorder**: move blocks up or down.
- **Icons**: `heart`, `lotus`, `feather`, `flower`, `sparkles`, `moon`, `sun`, `star`, `leaf`, `gift`, `smile`, `hand`, `mail`, `flute`, `cloud`, `home`.

### Prayers, jar notes and everything else

- `prayers.notes`: add `{ id: "p7", prayer: "…" }`. An optional `label` changes the word written on the hanging note.
- `jar.notes`: add as many lines as you like. Notes never repeat until every one has been read in that visit.
- `welcome`, `hero`, `offering`, `hug`, `finalLetter`: change any text.
- `signature`: the default "With love, / Your little brother" used under letters.
- `hidden`: the four secret letters (behind the peacock feather in the opening landscape, the small lotus below the "Open when…" cards, the tiny folded note in the footer, and the diya that appears after the final letter).

### Turning chapters on or off

```ts
sections: { letters: true, prayers: true, comfort: true, jar: true,
            memories: true, offering: true, hug: true, hiddenSurprises: true }
```

Chapter numbers renumber themselves automatically.

---

## 3. Add photographs (Chapter 7 — Our Little Memories)

The memories chapter stays **hidden until you add at least one memory**.

1. Put photos in `public/photos/` (e.g. `public/photos/diwali-2023.jpg`).
   - Resize them first: about 1200 px on the longest side and under ~300 KB each keeps the site fast on phones. Squoosh (squoosh.app) is a handy tool for this.
   - Portrait (4:5) photos fit the polaroid frames best; others are cropped gently.
2. Add entries to `memories.items`:

```ts
items: [
  {
    id: "memory-1",
    image: { src: "/photos/diwali-2023.jpg", alt: "Lighting diyas together on Diwali" },
    caption: "Our Diwali diyas",
    date: "Diwali 2023",                              // optional, any text
    description: "Why this moment matters to me…",     // optional
  },
  // A memory without a photo is shown as a handwritten card:
  { id: "memory-2", caption: "The day you…", description: "…" },
],
```

> Your photos become part of the public website files. Only use pictures you are both comfortable sharing via the link.

---

## 4. Replace the illustrations

All illustrations are hand-drawn SVG components in `src/components/illustrations/`:

| File | What it draws |
| --- | --- |
| `DivineEmblem.tsx` | Symbolic Radha Krishna: mor mukut, bansuri and lotus within a halo (hero and offering) |
| `VrindavanScene.tsx` | Yamuna, kunj, Kadamba trees and a distant temple (hero) |
| `KadambaTree.tsx` | The prayer tree |
| `FloralArch.tsx` | The welcome arch |
| `PeacockFeather.tsx`, `Lotus.tsx`, `Bansuri.tsx`, `GlassJar.tsx` | Small motifs |

**To use a real Radha Krishna painting** (one you own or have permission to use):

1. Save it as `public/illustrations/radha-krishna.jpg` (portrait works best).
2. In `personal-content.ts`:

```ts
illustrations: {
  radhaKrishna: { src: "/illustrations/radha-krishna.jpg", alt: "Radha Krishna in Vrindavan" },
},
```

It replaces the symbolic emblem in both the hero and the flower offering, inside a soft arched frame.

---

## 5. Music

Music is **off by default**. A small toggle appears in the corner once the surprise is opened. Her choice is remembered for her next visit, and it fades in and out gently.

- **Default:** a gentle bansuri-style melody in Raag Bhupali over a soft drone, **composed live in the browser** (`src/lib/bansuri.ts`). No recording is used, so there are no copyright concerns.
- **Your own recording:** put an MP3 in `public/music/` and set:

```ts
music: { enabled: true, src: "/music/bansuri.mp3", volume: 0.5, label: "Gentle bansuri", credit: "Artist name" },
```

  Only use audio you have permission to use, for example royalty-free music with a licence that allows this use, or a recording made by you or a friend.
- **No music at all:** set `enabled: false`.

---

## 6. Deploy

The site is fully static: no server, database or analytics.

### Cloudflare Pages (recommended)

**Option A, via Git:** push this folder to a private GitHub repository. In Cloudflare, go to **Workers & Pages → Create → Pages → Connect to Git** and use these settings:

- Build command: `npm run build`
- Build output directory: `out`
- Environment variable: `NEXT_PUBLIC_SITE_URL` = your final URL (e.g. `https://pyari-di.pages.dev`), so link previews can find the share image
- If the build complains about the Node version, add `NODE_VERSION` = `22`.

**Option B, drag and drop:** run `npm run build` locally, then in Cloudflare choose **Create → Pages → Upload assets** and drop the `out/` folder.

### Other static hosts

Netlify, Vercel and GitHub Pages all work the same way: build with `npm run build` and publish the `out/` folder.

---

## 7. Privacy

- Every page has `noindex, nofollow`, and `robots.txt` disallows all crawlers, so search engines are asked not to list the site.
- The link preview (WhatsApp, iMessage…) shows only a generic title, the line "A little corner of Vrindavan, made with love" and a lotus image (`public/og-image.png`, 1200×630, which you can replace). **No letters appear in previews.**
- `localStorage` only remembers the music on/off choice and which envelopes were opened. Nothing is sent anywhere.
- Note: the site is not password-protected. Anyone with the link can open it, so share the link only with her.

---

## 8. Project structure

```
src/
  app/                      layout, metadata (noindex, share preview), robots.txt
  content/
    personal-content.ts     ← all your words
    types.ts                shapes of the content
  components/
    Experience.tsx          the journey, in order
    WelcomeScreen.tsx       I.    A Little Surprise for You
    SpiritualHero.tsx       II.   Shreeji Ki Pyari Sakhi
    LettersChapter.tsx      III.  Things I Never Say (+ EmotionalEnvelope.tsx)
    PrayerTree.tsx          IV.   My Prayers for You
    ComfortCards.tsx        V.    For the Days You Need a Little Love
    MessageJar.tsx          VI.   A Jar Full of Little Reasons
    MemoryGallery.tsx       VII.  Our Little Memories (hidden when empty)
    FlowerOffering.tsx      VIII. A Flower for Shreeji
    VirtualHug.tsx          IX.   A Little Hug From Me
    FinalLetter.tsx         X.    One Last Thing, Pyari Di ✨
    LetterReveal.tsx        accessible letter dialog
    HiddenSurprise.tsx      the hidden surprises
    MusicPlayer.tsx         music toggle
    PetalFall.tsx           falling petals when the surprise opens
    illustrations/          hand-drawn SVGs
    ui/                     small shared pieces
  lib/
    bansuri.ts              live bansuri music engine
    storage.ts              local preferences
```

## Accessibility notes

- Every interactive element is a real button, reachable by keyboard, with touch targets of at least 44 px.
- Letters open in native `<dialog>` elements: focus moves into the letter, Escape closes it, and focus returns to the envelope.
- Visitors who choose "reduce motion" in their device settings get the same content without movement.
