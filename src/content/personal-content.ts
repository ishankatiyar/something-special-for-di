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
      "Perhaps the most beautiful blessing in life is when Shreeji, out of her boundless grace, awakens a little longing for herself in your heart. And slowly, her naam becomes your sweetest melody, her darshan becomes your greatest happiness, her seva becomes your deepest desire, and her lotus feet become the only home your soul ever wishes for. 🥹🌸🤍",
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

What makes you so special is the beautiful love you carry in your heart for Shreeji.

It's the way your eyes light up at the mere mention of her name, the childlike happiness on your face after having darshan, and the way your heart finds joy in being in her Dhaam.

I still remember seeing you after Radhavallabh Ju's darshan. There was something so beautiful about your happiness that day. Seeing you smile like that, I silently prayed that Shreeji would always keep you immersed in her prem.

I admire the gentleness of your heart, the innocence of your devotion, and the little ways in which your love for Shreeji reflects in your kindness towards others.

Perhaps one of the most beautiful blessings Shreeji has given me is the opportunity to share this journey of bhakti with you and call you my pyari di.

And even on the days when you feel unworthy, lost or distant from her, please remember that you are still her pyari sakhi. You don't have to earn her love by being perfect.

I pray that your eyes always long for her darshan, your lips find sweetness in her naam, and your heart finds its eternal home at her lotus feet.

Bas Shreeji aapko apne prem mein itna dooba dein ki aapke mann mein unke siwa kisi aur cheez ki chah hi na rahe.

You are my pyari di, but before anything else, you are Shreeji ki pyari sakhi. And to me, there is nothing more beautiful than that. 🥹🌸🤍`,
      },
      {
        id: "things-i-never-tell-you", // ✍️ SAMPLE
        title: "Things I Never Tell You",
        icon: "mail",
        message: `${nickname},

There are so many little things I wish I could tell you, but somehow, I never find the right words.

I never tell you how happy it makes me to see you happy in Shreeji's presence. That day, after Radhavallabh Ju's darshan, I wished I could preserve that beautiful smile of yours forever.

I pray that whenever your heart feels heavy, her naam brings you peace. Whenever you feel alone, you feel the warmth of her presence. And whenever the world exhausts you, you find rest in her aanchal.

I wish that someday, every tear that rolls down your cheeks is a tear of prem for Shreeji, every longing in your heart is for her darshan, and every little happiness brings you closer to her.

I don't know what good deed of mine made Shreeji bless me with a sister like you, but I hope our bond always becomes a reason for both of us to remember her more.

And perhaps the most heartfelt prayer I have for you is something I rarely say aloud.

Shreeji, meri pyari di ko kabhi apne charnon se door mat karna. Inhe apna banakar rakhna, inke mann mein apne liye prem badhate rehna, aur inhe apni seva ka saubhagya dena.

Of all the beautiful things I could wish for you, Di, I wish for you to have Shreeji. Because in having her, you have everything. 🥹🤍

`,
      },
      {
        id: "thank-you", // ✍️ SAMPLE
        title: `Thank You, ${nickname}`,
        icon: "heart",
        message: `${nickname},

Thank you for every time you quietly worried about me, and every time you made things a little easier without even realising it.

Thank you for all those sweet cards and messages you sent me on TalkLife. You might not realise how much those little gestures meant to me, but they always brought a smile to my face and warmth to my heart.

Thank you for going to Dhaam with me. Those moments of being in Shreeji's presence with you will always hold a special place in my heart.

Thank you for caring for me like a sister, for looking after me, and for making me feel that I have someone I can turn to. 

Thank you for being my safe space, where I can be myself without the fear of being misunderstood. I know I don't always express my emotions well, but your presence means more to me than I could ever put into words.

And above everything else, thank you for simply being there, Pyari Di. ✨

Sometimes, I wonder how beautifully Kanha brings people into our lives. I will always be grateful to Kanha and Shreeji for blessing me with a sister like you.

Thank you for being you, and thank you for being my Pyari Di.

May Shreeji's Pyari Sakhi always keep smiling. 🥹🤍

Thank You, Pyari Di ✨`,
      },
      {
        id: "what-your-presence-means", // ✍️ SAMPLE
        title: "What Your Presence Means to Me",
        icon: "home",
        message: `${nickname},

You don't always have to say something or do anything for me, pyari di. I simply feel grateful to Shreeji for blessing me with a sister with whom I can share my love for her.

More than anything, I wish for our bond to be rooted in Shreeji's prem. May we always remind each other of her, find happiness in talking about her, and encourage each other to walk closer to her lotus feet.

And if there is anything I truly wish to see in your life, it is Shreeji's grace unfolding in the most beautiful ways — your heart immersed in her prem, your eyes longing for her darshan, and your soul finding its home in her seva.

Having you as my pyari di is a blessing, but seeing you become entirely Shreeji's would be an even greater one. 🥹🤍`,
      },
      {
        id: "little-things-i-appreciate", // ✍️ SAMPLE
        title: "Little Things I Appreciate About You",
        icon: "flower",
        message: `${nickname},

I appreciate the childlike happiness on your face whenever you have Shreeji's darshan, the way you talk about Kanha, and the devotion you carry in your heart.

Perhaps I don't appreciate you enough in words, but please know that your little gestures never go unnoticed.

Never lose that beautiful innocence and gentleness of yours, pyari di. They make you so beautifully you. 🥹🤍`,
      },
      {
        id: "things-i-wish-you-knew", // ✍️ SAMPLE
        title: "Things I Wish You Knew",
        icon: "feather",
        message: `${nickname},

I wish you knew that you don't always have to be strong. You are allowed to feel tired, to have difficult days, and to let someone else take care of you sometimes.

I wish you knew that you can share your worries with me without ever feeling like a burden. Your little ishu would be just as happy to listen to your sorrows as he is to hear about your happiness.

And on the days when you forget how precious you are, I hope you remember that you are Shreeji ki pyari sakhi, loved and cherished beyond what words could ever express.

And there's one little thing I don't think I've ever told you, Di. Whenever you call me "Ishu", it makes me feel so special. I don't know how to explain it, but there's something so warm and affectionate about hearing it from you. It's such a small thing, yet it makes my heart smile every single time.

Thank you for making me feel like your chhota sa bhai in the sweetest little ways, without even realising it. 

Bas apna bhi utna hi khayal rakha karo, pyari di, jitna aap dusron ka rakhti ho. 🥹🤍`,
      },
      {
        id: "my-favourite-memories", // ✍️ SAMPLE — please write real memories here
        title: "My Favourite Memories",
        icon: "star",
        message: `${nickname},

Among all the memories I have with you, going to Dhaam together will always be the closest to my heart.

I still remember how happy you were after having darshan of Radhavallabh Ju. Aap itne khush the na, pyari di, ki aapko dekh kar hi mujhe itni khushi ho rahi thi. I wish I could preserve that moment forever.

Those little conversations, the sweet cards you sent me on TalkLife, and the moments we spent talking about Kanha and Shreeji are all so precious to me.

Sometimes, the most beautiful memories aren't about the places we visit but about the people we share those moments with.

I pray that Shreeji gives us many more opportunities to visit Dhaam together and create more such beautiful memories.

Aur har baar aapke chehre par wahi pyari si muskaan dekhne ko mile. 🥹🤍`,
      },
      {
        id: "a-promise-from-me", // ✍️ SAMPLE
        title: "A Promise From Me",
        icon: "hand",
        message: `${nickname},

I cannot promise to take away all your sorrows or make every difficult day easier, but I promise to listen whenever you need someone to talk to.

I promise to celebrate your little joys, respect your silences, and never judge you for what you feel.

You don't always have to be the caring elder sister. Sometimes, let your little brother take care of you too.

And whenever I stand before Shreeji, there will always be a little prayer for your happiness and well-being.

Bas Shreeji se yahi prarthana hai ki unki pyari sakhi ke chehre par hamesha muskaan rahe.

Aur mujhe hamesha aapka pyara sa chhota bhai bane rehne ka saubhagya mile. 🥹🤍`,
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
      { id: "p4", prayer: "May Shreeji always keep you sheltered in her aanchal." },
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

It's okay to cry, to feel overwhelmed, and to not have everything figured out. You don't have to hide your sadness behind a smile.

Bas ek baar aankhein band karke Shreeji ko yaad karna. Imagine resting your head in her lap and letting her take care of all those worries that your heart has been carrying.

And whenever you feel like talking, your little brother is here to listen, even if you have nothing to say.

I may not have a solution to everything, but I would love to sit beside you through the difficult moments too.

Apna khayal rakha karo, pyari di. Aap bahut anmol ho.

May Shreeji embrace your heart with all her love and give you the peace you deserve. 🥹🫂🤍`,
      },
      {
        id: "open-when-alone", // ✍️ SAMPLE
        title: "Open When You Feel Alone",
        icon: "moon",
        message: `${nickname},

Even on the days when you feel that no one understands what your heart is going through, remember that Shreeji knows every little emotion of yours, even the ones you cannot put into words.

You are her pyari sakhi. How could she ever leave your side?

And haan, aapka ek chhota sa bhai bhi hai na. You don't need a reason to reach out to me. We can talk about everything, or we can talk about absolutely nothing.

Whenever the world feels a little lonely, come back to this little Vrindavan I made for you. Let it remind you that you are thought of, cared for, and remembered in someone's prayers.

Sending you the warmest hug, pyari di. 🥹🫂🤍`,
      },
      {
        id: "open-when-exhausted", // ✍️ SAMPLE
        title: "Open When You Feel Exhausted",
        icon: "leaf",
        message: `${nickname},

Thak gaye ho na aap?

You spend so much of your time taking care of others. For a little while, forget about everything and take care of yourself too.

It's okay to leave a few things unfinished. Not everything needs your attention today. You deserve to rest without feeling guilty about it.

Kaash abhi aapke paas hota, aapke liye kuch achha sa banata aur kehta, "Bas pyari di, ab aap thoda aaram karo."

For now, close your eyes, remember Shreeji, and imagine resting peacefully in her lap. Leave all your worries at her lotus feet.

The world can wait a little, pyari di. Your well-being matters too.

May Shreeji gently take away your tiredness and bless you with a peaceful heart and restful sleep.

Sending you a big, warm hug from your chhota sa bhai. 🥹🫂🤍`,
      },
      {
        id: "open-when-doubt", // ✍️ SAMPLE
        title: "Open When You Doubt Yourself",
        icon: "star",
        message: `${nickname},

Kaash aap khud ko meri nazron se dekh paate.

You would see a beautiful soul with a gentle heart, someone whose little acts of kindness make a difference in ways she doesn't even realise.

Please don't let a difficult day, a mistake, or someone's words make you question your worth. You don't have to be perfect to deserve love and happiness.

And whenever you feel that you aren't good enough, remember whose pyari sakhi you are. Shreeji's love for you isn't measured by your achievements or how perfectly you handle everything.

Trust yourself a little more, pyari di, and leave the rest at Shreeji's lotus feet.

Your little brother believes in you, even on the days when you struggle to believe in yourself.

Aap bahut pyare ho, bas kabhi khud ko bhool mat jaana. 🥹🤍`,
      },
      {
        id: "open-when-miss-someone", // ✍️ SAMPLE
        title: "Open When You Miss Someone",
        icon: "feather",
        message: `${nickname},

Missing someone is just love that hasn't found where to go yet.

Let it go to Kanha for now. He keeps everything safe — every person, every memory, every feeling.

May Shreeji comfort your heart and keep the people you cherish in her loving care.`,
      },
      {
        id: "open-when-heavy", // ✍️ SAMPLE
        title: "Open When Life Feels Heavy",
        icon: "lotus",
        message: `${nickname},

You don't have to figure out your entire life today. It's okay to take things one day at a time, and on particularly difficult days, one moment at a time.

Bas apne mann ki saari baatein Shreeji se keh dena. Imagine sitting at her lotus feet, resting your head in her lap, without having to explain a single thing. She knows what your little heart is going through.

And please, pyari di, never hesitate to share your worries with your chhota sa bhai. I may not be able to make everything better, but I would love to make things a little less heavy for you.

Shreeji se bas yahi prarthana hai ki jab bhi aapka mann bhaari ho, woh aapko apne aanchal mein samet lein aur aapke mann ko sukoon dein.

🥹🫂🤍`,
      },
      {
        id: "open-when-need-smile", // ✍️ SAMPLE
        title: "Open When You Need a Smile",
        icon: "smile",
        message: `${nickname},

Oyee, pyari di ✨

Aaj meri pyari di ki muskaan kahan gayi?

Imagine Kanha stealing your worries instead of makhan, and Shreeji gently smiling at you, reminding you that you are her precious little sakhi.

And somewhere, your silly little brother is probably thinking of another way to make you smile. He even made an entire website for you! 😂

You don't have to force yourself to smile if today feels difficult. Just be a little gentle with yourself.

Sending you a little extra love, a big warm hug, and a basket full of flowers from Vrindavan. 🌸

Aur haan, apni pyari si smile ka khayal rakha karo. Bahut sundar lagte ho aap jab muskurate ho. 🥹🤍`,
      },
      {
        id: "open-when-need-hug", // ✍️ SAMPLE
        title: "Open When You Need a Hug",
        icon: "heart",
        message: `${nickname},

Bas ek baar aankhein band karo aur kalpana karo ki Shreeji ne aapko apne aanchal mein samet liya hai.

Aapka sir unki god mein hai, aur woh bade pyaar se aapke sir par haath pher rahi hain.

You don't have to explain your sorrows to her. She knows every little emotion, every unspoken prayer, and every tear your heart has held back.

Imagine her gently whispering, "Meri pyari sakhi, main hoon na."

Let yourself rest in her embrace, away from all the worries of this world. There is nowhere else you need to be, nothing you need to prove.

Bas aap aur aapki Shreeji, unka nishchal prem aur unki god ka sukoon.

Shreeji apni pyari sakhi ko hamesha apne aanchal ki chhaon mein rakhein. 🥹🌸🤍`,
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
  "May Shreeji always keep you in the shade of her aanchal.",
  "Meri pyari di ko kisi ki nazar na lage. 🧿",
  "Pyari di, aaj Shreeji se apne mann ki saari baatein kari na?",
  "Oyee di, zyada overthinking nahi karni. Shreeji hain na! 🤍",
  "Oyee pyari di, paani piya? Apna khayal bhi rakha karo na! 🥹",
  "May Shreeji fulfil those little wishes that you have never told anyone about.",
  "Shreeji ki itni pyari sakhi ho aap. Khud se bhi thoda prem kiya karo.",
  "May your eyes shed more tears of bhakti and happiness than of sorrow.",
  "Bas meri pyari di, Shreeji ki pyari sakhi, hamesha khush rahe, muskurati rahe aur Shreeji ke prem mein doobi rahe. 🤍",
  "Pyari di ✨, aap muskurate hue bahut sundar lagte ho. Bas aise hi muskuraya karo.",
  "Pyari di, aapne khana toh time se khaya na? 👀",
  "Di, agar kabhi mann udaas ho, toh Shreeji ko apne mann ki saari baatein bata dena.",
  "Radhe Radhe, meri pyari di. This note has no purpose other than making you smile. 🤍",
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

Keep this little hug close to your heart, pyari di ✨. And whenever you need a little extra warmth, remember that your chhota sa bhai has an endless supply of jhappiyan reserved just for you. 🥹🫂🤍`,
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
    signature: "With love,\nYour little ishu.",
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

Acchaaa, toh aapne ye bhi dhoondh liya, pyari di? 😂✨

Well, here's a little secret. This entire website is actually a complaint letter to Shreeji, disguised as a gift.

My complaint is that her pyari sakhi doesn't take enough care of herself, worries a little too much, and sometimes forgets how precious she is.

So, through this little website, I am secretly requesting Shreeji to give you extra happiness, extra sukoon, countless opportunities for darshan, and a lifetime of beautiful moments in Dhaam.

Aur haan, Shreeji se ek chhoti si request aur hai — ki mujhe aapko pareshaan karne aur hasaane ka saubhagya milta rahe. 😂

Ab ye secret sirf aapke, mere aur Shreeji ke beech hai.

Bahut pyare ho aap, meri pyari di. 🥹🤍`,
    },
    lotus: {
      id: "secret-lotus", // ✍️ SAMPLE
      title: "A little lotus, just for you",
      icon: "lotus",
      message: `${nickname},

And of all the things I could wish for you, my favourite wish is that someday, Shreeji becomes your entire world, and you become completely hers.

Kitna sundar hoga na, pyari di? 🥹🤍`,
    },
    footerNote: {
      id: "secret-footer-note", // ✍️ SAMPLE
      title: "Psst…",
      icon: "mail",
      message: `You read all the way to the end. Of course you did. 🤍

Bas ek aakhiri si baat, pyari di ✨

This little website ends here, but my prayers for you don't.

May every chapter of your life bring you a little closer to Shreeji, until your heart knows no home other than her lotus feet.

Shreeji ki pyari sakhi, apna khayal rakhna. 🥹🤍

— Aapka chhota sa bhai.`,
    },
    afterFinal: {
      id: "secret-after-final", // ✍️ SAMPLE
      title: "One more little thing",
      triggerLabel: "Light the diya",
      icon: "sparkles",
      message: `${nickname},

If Shreeji blesses us with the opportunity, I wish to visit Dhaam with you again, walk through the little lanes of Vrindavan, sing her name together, and spend hours in her presence without worrying about the world outside.

Tab tak, Shreeji se bas yahi prarthana hai ki woh hum dono ko baar-baar apne Dhaam bulati rahein.

Aur haan, agli baar Dhaam jaayenge toh jaldi uthunga, taaki meri pyari di ko aur paas se darshan ho sakein. 🥹🤍

Radhe Radhe, Shreeji ki pyari sakhi. 🌸`,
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
