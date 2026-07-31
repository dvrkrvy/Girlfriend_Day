import { SiteConfig } from "@/types/config";

export const siteConfig: SiteConfig = {
  girlfriendName: "Puja",
  boyfriendName: "Ray",
  anniversaryDate: "Our Last Day",

  // Main Portrait Couple Photograph
  couplePhoto: "/images/bg-pic.jpeg",

  // Section 07 - Scrapbook photos
  girlfriendPhotos: [
    {
      id: 1,
      url: "/images/pic1.jpeg",
      caption: "your smile ♡",
      rotation: -3,
      location: "Golden hour moment",
      sticker: "👑 favorite human"
    },
    {
      id: 2,
      url: "/images/pic2.jpeg",
      caption: "how did i get this lucky again?",
      rotation: 4,
      location: "Beautiful memory",
      sticker: "✨ 100/10 cuteness"
    },
    {
      id: 3,
      url: "/images/pic3.jpeg",
      caption: "fell for you twice 🥰",
      rotation: -2,
      location: "Special day out",
      sticker: "🔒 mine?"
    },
    {
      id: 4,
      url: "/images/pic4.jpeg",
      caption: "yeah, i'm still obsessed with you.",
      rotation: 5,
      location: "Random candid moment",
      sticker: "💘 illegal smile"
    }
  ],

  // Section 03 - Quiz Questions
  quizQuestions: [
    {
      id: 1,
      question: "what happened when we started talking again?",
      options: [
        "we acted like complete strangers",
        "it felt like zero time had passed at all",
        "i immediately remembered how much i missed you",
        "both b & c, obviously"
      ],
      correctAnswer: 3,
      correctFeedback: "spot on! the moment we spoke, my heart knew immediately. 💖",
      wrongFeedback: "are you serious right now? you know it's b & c! 😤"
    },
    {
      id: 2,
      question: "what is my absolute favorite thing about you?",
      options: [
        "your contagious laugh",
        "how safe i feel when i'm around you",
        "literally everything about you",
        "the way you look at me when you think i'm not looking"
      ],
      correctAnswer: 2,
      correctFeedback: "correct! literally everything about you. ✨",
      wrongFeedback: "those are all true, but the answer is EVERYTHING!"
    },
    {
      id: 3,
      question: "who fell for whom twice?",
      options: [
        "me, 1000% (guilty as charged!)",
        "you, even if you won't admit it right away",
        "both of us simultaneously",
        "it's a mystery for the ages"
      ],
      correctAnswer: 0,
      correctFeedback: "guilty! i fell for you the first time, and fell even harder the second time. ❤️",
      wrongFeedback: "nope, i am proudly admitting i fell for you all over again!"
    },
    {
      id: 4,
      question: "who is 100% guaranteed to fall asleep 10 minutes into a movie?",
      options: [
        "me (never happening)",
        "you (every single time)",
        "both of us simultaneously",
        "the movie was just boring"
      ],
      correctAnswer: 1,
      correctFeedback: "bingo! 10 minutes in and you're sleeping softly on my shoulder. 😴",
      wrongFeedback: "nice try! don't lie to yourself, sleeping beauty."
    },
    {
      id: 5,
      question: "what is my weakness?",
      options: [
        "iced coffee",
        "videogames",
        "you making puppy eyes at me",
        "late night snacks"
      ],
      correctAnswer: 2,
      correctFeedback: "you know you win every argument the moment you make that face. 🥺",
      wrongFeedback: "close, but those puppy eyes destroy all my defenses instantly!"
    },
    {
      id: 6,
      question: "what happens when we try to decide what to eat?",
      options: [
        "we make a calm adult decision",
        "we spend 45 minutes saying 'i don't know, what do you want?'",
        "we order pizza for the 4th time",
        "both b & c"
      ],
      correctAnswer: 3,
      correctFeedback: "facts! 45 minutes of debate followed by emergency pizza. 🍕",
      wrongFeedback: "have we ever made a calm quick decision on food? be real!"
    },
    {
      id: 7,
      question: "what is your secret superpower?",
      options: [
        "making a bad day 100x better instantly",
        "looking ridiculously cute without trying",
        "winning every single debate",
        "all of the above"
      ],
      correctAnswer: 3,
      correctFeedback: "correct! you have all the ultra-rare passive stats unlocked. ✨",
      wrongFeedback: "trick question — it's ALL of the above!"
    },
    {
      id: 8,
      question: "what is my ultimate goal with this website?",
      options: [
        "to show off coding skills",
        "to make you smile today",
        "to ask you to be mine again ❤️",
        "all of the above!"
      ],
      correctAnswer: 3,
      correctFeedback: "YES! to make you smile, and ask you to be mine again. 💍",
      wrongFeedback: "read carefully! it's all of the above!"
    }
  ],

  // Section 04 - 30 Things Ray Loves About Puja
  reasons: [
    "the way your smile still makes my heart skip a beat.",
    "how talking to you feels like coming home after a long day.",
    "how you make bad days instantly brighter just by being yourself.",
    "your face. obviously. (10/10 visual perfection).",
    "the fact that even after everything, we still laugh at the same stupid jokes.",
    "you're ridiculously cute, especially when you get super excited.",
    "the cute little laugh you do when you're genuinely flustered.",
    "how warm and cozy it feels whenever we cuddle.",
    "your random bursts of high energy out of nowhere.",
    "the soft, gentle way you look at me when we're just talking.",
    "how deeply caring and compassionate you are.",
    "your adorable little habits that you don't even realize you do.",
    "the happy little dance you do whenever good food arrives.",
    "how insanely smart and intuitive you are.",
    "your sleepy voice on the phone when you first wake up.",
    "the natural, comforting way your hand fits right into mine.",
    "how you can instantly tell what i'm thinking without a word.",
    "your impeccable sense of style (even in oversized sweatpants).",
    "the fact that you're not just someone i love, but my favorite person to talk to.",
    "how you inspire me every single day to be a better man.",
    "your infinite patience whenever i'm being stubborn.",
    "how ridiculously cute you look when you wear my hoodies.",
    "your strength and grace through every chapter of life.",
    "the way you always know exactly how to comfort me when i'm stressed.",
    "how beautiful you are—inside, outside, and in every single dimension.",
    "our shared history and all the amazing memories we've built together.",
    "the comfortable silence we can share together without feeling awkward.",
    "how no matter how much time passed, my heart never forgot you.",
    "the feeling of peace i get whenever i'm near you.",
    "just everything about you. i love you, and i want to build our future together."
  ],

  // Section 05 - Boyfriend Dispenser
  boyfriendPackages: [
    {
      id: 1,
      name: "my fresh start special",
      badge: "LEGENDARY",
      contents: ["100% devotion & loyalty 💖", "unlimited fresh beginnings", "zero pressure, just pure love", "1 extremely dedicated guy"]
    },
    {
      id: 2,
      name: "the deluxe cuddle session",
      badge: "RARE",
      contents: ["1 full hour of aggressive spooning", "back scratches for you 💆‍♀️", "personal heater mode activated 🚀"]
    },
    {
      id: 3,
      name: "the emergency mood lifter",
      badge: "EPIC",
      contents: ["immediate pizza / boba delivery 🍕", "10 absurd goofy faces to make you laugh", "tucked into a cozy blanket burrito 🌯"]
    },
    {
      id: 4,
      name: "my 100% devotion pass",
      badge: "ULTIMATE",
      contents: ["unlimited hand holding 🤝", "late night phone calls until you sleep 🌙", "me being crazy about you"]
    },
    {
      id: 5,
      name: "the attention seeker",
      badge: "UNCOMMON",
      contents: ["50 unsolicited compliments", "random head taps & cheek squeezes 🤏", "excessive clinginess activated"]
    },
    {
      id: 6,
      name: "the safe space bundle",
      badge: "EPIC",
      contents: ["listening actively with zero judgment 🎧", "nodding & agreeing with everything you say", "my shoulder to lean on anytime"]
    },
    {
      id: 7,
      name: "chef special (attempt)",
      badge: "RARE",
      contents: ["breakfast in bed 🥞", "kitchen clean-up duty", "bonus chef kiss 👨‍🍳"]
    },
    {
      id: 8,
      name: "the princess treatment",
      badge: "MYTHIC",
      contents: ["door holding & jacket offering 🧥", "carrying all your heavy bags", "treating you like royalty non-stop 👑"]
    },
    {
      id: 9,
      name: "the movie night kit",
      badge: "RARE",
      contents: ["snacks curated for you 🍿", "hand holding throughout the film", "permission to fall asleep 10 minutes in"]
    },
    {
      id: 10,
      name: "the hypeman protocol",
      badge: "LEGENDARY",
      contents: ["gasping at your outfit pictures 📸", "leaving fire emojis on every post 🔥", "bragging about you to everyone"]
    },
    {
      id: 11,
      name: "the sweet tooth delivery",
      badge: "UNCOMMON",
      contents: ["your favorite dessert 🍦", "zero calorie judgment zone", "sharing the last bite with you"]
    },
    {
      id: 12,
      name: "the serotonin boost",
      badge: "RARE",
      contents: ["10 cute dog memes sent to you 🐶", "random kiss on your nose 👃", "heartfelt whisper in your ear"]
    },
    {
      id: 13,
      name: "the pillow fort architect",
      badge: "EPIC",
      contents: ["building a 5-star blanket fortress for you 🏰", "fairy light ambiance", "cozy movie bingeing spot"]
    },
    {
      id: 14,
      name: "secret admirer pack",
      badge: "MYTHIC",
      contents: ["handwritten sticky notes hidden in your bag 📝", "random text saying 'i love you'", "cute surprise gift coming soon"]
    },
    {
      id: 15,
      name: "the car concert partner",
      badge: "COMMON",
      contents: ["singing off-key at top volume 🎤", "holding your hand at red lights 🚦", "passenger seat dj privilege"]
    },
    {
      id: 16,
      name: "the stress melter",
      badge: "LEGENDARY",
      contents: ["15-minute foot / neck massage 💆", "dimmed lighting & gentle rain sounds 🌧️", "telling you how proud i am of you"]
    },
    {
      id: 17,
      name: "the shopping buddy",
      badge: "RARE",
      contents: ["holding your purse with pride 👛", "giving genuine feedback on clothes", "patience level set to 100%"]
    },
    {
      id: 18,
      name: "the lazy sunday bundle",
      badge: "UNCOMMON",
      contents: ["zero alarm clock morning ⏰", "staying in pajamas all day", "endless cuddling under duvet"]
    },
    {
      id: 19,
      name: "the midnight snack raid",
      badge: "RARE",
      contents: ["sneaking to the fridge at 1 am 🌙", "making late night noodles together 🍜", "whispering so no one wakes up"]
    },
    {
      id: 20,
      name: "the forever & ever contract",
      badge: "ULTIMATE",
      contents: ["100% loyalty & devotion 💖", "unbreakable bond", "one crazy guy who will love you forever"]
    }
  ],

  // Section 06 - Open When Envelopes
  openWhenMessages: [
    {
      id: "sad",
      title: "open when you're feeling down",
      emoji: "💌",
      subtitle: "for when the world feels heavy...",
      letter: `hey,\n\ni hate knowing that you're feeling down right now. if i could just take whatever pain or sadness you're carrying and bear it myself, i would do it without thinking twice.\n\njust take a deep breath. you really don't have to carry everything all by yourself.\n\nplease remember how much i appreciate you. i am literally right here, in your corner, supporting you through every step.\n\nwhenever you feel like it, just call or text me. i'll just listen, or we can sit in silence while you rest your mind.\n\nyou're my sun. rainy days pass, but how i feel about you never will. ❤️`
    },
    {
      id: "missMe",
      title: "open when you miss us",
      emoji: "💌",
      subtitle: "when you wonder about us...",
      letter: `hey there,\n\nif you're reading this, chances are i'm missing you just as much—probably way more, to be honest. being apart really just made me realize how rare and special what we have is.\n\nwhenever you miss us, look at our pictures, think about all those times we couldn't stop laughing over stupid things, and know that i'm right here waiting for you.\n\ni'm basically counting down the minutes until i get to see your face again. send me a text right now! 📱💖`
    },
    {
      id: "uncertain",
      title: "open when you're overthinking things",
      emoji: "💌",
      subtitle: "just in case your brain is being noisy...",
      letter: `hey baby,\n\ni know taking steps towards something new (or renewed) can feel overwhelming. but i just want you to know there's zero pressure from me—only honesty and genuine love.\n\nwe don't have to rush anything at all. i just want to treat you right, make you laugh, and be that person who brings peace into your life instead of stress.\n\nyou are worth every single effort. take a deep breath. we've got this. ❤️`
    },
    {
      id: "badDay",
      title: "open when you've had a bad day",
      emoji: "💌",
      subtitle: "leave the bad day at the door...",
      letter: `hey hardworking girl,\n\ni'm so sorry today was rough. some days just feel like an absolute uphill battle. but listen to me:\n\none bad day does NOT define how amazing, smart, and capable you are. you've survived 100% of your worst days so far, and you're going to get through this one too.\n\nnow, your only job for the rest of tonight is to rest. kick off your shoes, put on comfortable clothes, and let me handle whatever i can for you.\n\ni'm so proud of you. 🌟`
    },
    {
      id: "reassurance",
      title: "open when you need reassurance",
      emoji: "💌",
      subtitle: "in case you wonder where my heart is...",
      letter: `my darling,\n\nif doubt is creeping into your head right now, let me just clear it up:\n\nmy heart is right where it has always been—with you. falling for you again wasn't even a choice; it was just the most natural thing in the world.\n\nyou are not hard to love. you are the sweetest, most wonderful blessing in my life. there is literally no one else i'd rather talk to, laugh with, or hold hands with.\n\nyou are my favorite person. 🏠❤️`
    },
    {
      id: "wantToHear",
      title: "open when you just want a smile",
      emoji: "💌",
      subtitle: "a random reminder...",
      letter: `hi pretty!\n\nno special reason needed for this one—just wanted to remind you that somewhere out there, i'm sitting at my screen, smiling at your pictures, and feeling ridiculously lucky that you're in my life.\n\ni hope your day brings you as much joy as you bring into my life every single day.\n\nnow give this screen a little kiss and get back to being iconic! 😘✨`
    }
  ],

  // Section 08 - Our Bucket List
  bucketList: [
    { id: 1, title: "make it official with you again ❤️", category: "Someday", completed: false, notes: "The most important one!" },
    { id: 2, title: "go on a spontaneous late night drive with zero destination", category: "Dates", completed: true, notes: "Best memories!" },
    { id: 3, title: "have a super fancy dress-up date night", category: "Dates", completed: false },
    { id: 4, title: "take way too many photobooth pictures together", category: "Random things", completed: true },
    { id: 5, title: "stay up talking until 4 AM until we're exhausted", category: "Random things", completed: true },
    { id: 6, title: "travel to a foreign city we've never visited", category: "Places", completed: false },
    { id: 7, title: "build a massive blanket fort in the living room", category: "Random things", completed: false },
    { id: 8, title: "try a crazy exotic food neither of us can pronounce", category: "Food", completed: false },
    { id: 9, title: "watch the sunrise on a beach wrapped in one blanket", category: "Places", completed: false },
    { id: 10, title: "grow old, wrinkly, and still hold hands everywhere", category: "Someday", completed: false }
  ],

  // Section 09 - Achievements
  achievements: [
    {
      id: 1,
      title: "Fell For You Twice",
      description: "Proof that true connection never fades.",
      icon: "🎯",
      unlockedDate: "Unlocked",
      rarity: "LEGENDARY"
    },
    {
      id: 2,
      title: "My Favorite Person",
      description: "Surpassed all human competition in record speed.",
      icon: "⭐",
      unlockedDate: "Unlocked",
      rarity: "MYTHIC"
    },
    {
      id: 3,
      title: "Survived The Plot Twist",
      description: "We found our way back to each other.",
      icon: "🛡️",
      unlockedDate: "Unlocked",
      rarity: "EPIC"
    },
    {
      id: 4,
      title: "Made Me Smile On A Bad Day",
      description: "Passive aura that heals all my negative emotional status effects.",
      icon: "✨",
      unlockedDate: "Always Active",
      rarity: "PASSIVE"
    },
    {
      id: 5,
      title: "Stole My Heart Again",
      description: "Grand theft auto, but make it romantic.",
      icon: "🧥",
      unlockedDate: "Permanent",
      rarity: "RARE"
    },
    {
      id: 6,
      title: "Future Partner Candidate #1",
      description: "Unanimously nominated by a jury of one very in love me.",
      icon: "🏆",
      unlockedDate: "Pending Proposal",
      rarity: "TOP TIER"
    },
    {
      id: 7,
      title: "Lifetime Subscription",
      description: "Ready to auto-renew forever if you say YES.",
      icon: "💍",
      unlockedDate: "Awaiting Confirmation",
      rarity: "ULTIMATE"
    }
  ],

  // Section 10 - Support Options
  supportOptions: [
    {
      id: "hug",
      label: "I need a hug",
      emoji: "🫂",
      message: "Sending you the biggest, tightest, warmest virtual hug right now! Wrap your arms around yourself and imagine it's me squeezing you tight.",
      actionText: "Claim Virtual Hug"
    },
    {
      id: "terribleDay",
      label: "I had a terrible day",
      emoji: "😭",
      message: "I am so sorry your day sucked. Vent to me, text me every detail, or just sit quietly with me. I'm here for you always, baby.",
      actionText: "Vent to me"
    },
    {
      id: "missYou",
      label: "I miss us",
      emoji: "🥺",
      message: "I miss us too, dummy! More than words can say. Can't wait to see your face again.",
      actionText: "Send Kiss"
    },
    {
      id: "reassurance",
      label: "I need reassurance",
      emoji: "💗",
      message: "You are doing great. You are deeply loved. You are stunning, smart, and my absolute favorite person in the universe.",
      actionText: "Remind Me Again"
    },
    {
      id: "sleep",
      label: "I can't sleep",
      emoji: "😴",
      message: "Close your eyes, breathe slowly, and imagine lying right beside me. Put on some rain sounds. Goodnight my sweet angel.",
      actionText: "Sweet Dreams"
    },
    {
      id: "justWantYou",
      label: "I want to talk",
      emoji: "❤️",
      message: "I always want to talk to you. Call or text me right now!",
      actionText: "Call Ray"
    }
  ],

  // Section 11 - The Serious Part
  seriousLetter: {
    heading: "okay. seriously.",
    subheading: "a note straight from my heart...",
    paragraphs: [
      "i wanted to build something special for you—something that captures how much you still mean to me and how incredibly grateful i am that we're in each other's lives again.",
      "when we took a break, it showed me one thing very clearly: no matter where life takes us, my heart always finds its way back to you. you make me laugh harder than anyone else, and being around you just feels right.",
      "i don't want to rush you or pressure you into anything. i just want us to build something even stronger, sweeter, and happier than before.",
      "you are my favorite person, my best friend, and the girl i fall for over and over again.",
      "i love you. and if you're ready... i want to ask you something."
    ]
  },

  // Section 12 - Finale
  finalMessage: {
    teaser: "you made it.",
    question: "WILL YOU BE MY GIRLFRIEND AGAIN?",
    subheadline: "let's start our next chapter together ❤️",
    acceptedMessage: "YES!! 🎉 we are officially a couple again! come collect your man ❤️",
    yesButtonText: "YES! 💖",
    definitelyYesButtonText: "DEFINITELY YES! 🥰"
  },

  // Audio configuration
  audio: {
    songTitle: "Maula Mere Maula",
    songArtist: "Roop Kumar Rathod",
    songUrl: "/audio/maula-mere.mp3",
    voiceNoteUrl: "",
    voiceNoteDuration: "0:45"
  }
};
