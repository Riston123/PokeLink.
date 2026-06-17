/* =========================================
   POKÉHUB — app.js (AI‑Enhanced Version)
   ========================================= */

/* ── DATA ── */
const POKEMON_DB = [
  { name:"Charizard",   emoji:"🔥", type:"Fire/Flying",   rarity:"Rare",   price:210, cond:"Mint",        stars:5, category:"tcg"     },
  { name:"Mewtwo",      emoji:"🔮", type:"Psychic",       rarity:"Ultra",  price:350, cond:"Near Mint",   stars:5, category:"tcg"     },
  { name:"Pikachu",     emoji:"⚡", type:"Electric",      rarity:"Common", price:15,  cond:"Lightly Played",stars:4, category:"tcg"  },
  { name:"Rayquaza",    emoji:"🐉", type:"Dragon/Flying", rarity:"Shiny",  price:120, cond:"Mint",        stars:5, category:"tcg"     },
  { name:"Snorlax",     emoji:"😴", type:"Normal",        rarity:"Rare",   price:55,  cond:"Good",        stars:3, category:"nearby"  },
  { name:"Gengar",      emoji:"👻", type:"Ghost/Poison",  rarity:"Rare",   price:80,  cond:"Near Mint",   stars:4, category:"tcg"     },
  { name:"Blastoise",   emoji:"🌊", type:"Water",         rarity:"Rare",   price:95,  cond:"Mint",        stars:4, category:"nearby"  },
  { name:"Eevee",       emoji:"🦊", type:"Normal",        rarity:"Common", price:20,  cond:"Good",        stars:3, category:"nearby"  },
];

const NEARBY_SPAWNS = [
  { name:"Dragonite",  emoji:"🐲", dist:"80m",   rarity:"rare"  },
  { name:"Lapras",     emoji:"🧊", dist:"120m",  rarity:"shiny" },
  { name:"Pikachu",    emoji:"⚡", dist:"45m",   rarity:"common"},
  { name:"Snorlax",    emoji:"😴", dist:"200m",  rarity:"rare"  },
  { name:"Mewtwo",     emoji:"🔮", dist:"350m",  rarity:"rare"  },
  { name:"Gardevoir",   emoji:"💖", dist:"95m",   rarity:"rare"   },
  { name:"Golem",       emoji:"🪨", dist:"310m",  rarity:"common" },
  { name:"Lucario",     emoji:"🥋", dist:"140m",  rarity:"rare"   },
  { name:"Eevee",       emoji:"🦊", dist:"60m",   rarity:"common" },
  { name:"Articuno",    emoji:"❄️", dist:"420m",  rarity:"shiny"  },
  { name:"Charmeleon",  emoji:"🔥", dist:"150m",  rarity:"common" },
  { name:"Gyarados",    emoji:"🌊", dist:"500m",  rarity:"rare"   },
  { name:"Celebi",      emoji:"🌿", dist:"260m",  rarity:"shiny"  }
];

const RAIDS = [
  { name:"Zapdos",   stars:"⭐⭐⭐⭐⭐", time:"12m 10s" },
  { name:"Snorlax",  stars:"⭐⭐",       time:"8m 45s"  },
  { name:"Mewtwo",   stars:"⭐⭐⭐⭐⭐", time:"4m 30s"  },
  { name:"Articuno", stars:"⭐⭐⭐⭐",   time:"22m 00s" },
  { name:"Gengar",    stars:"⭐⭐⭐⭐",   time:"6m 55s"  },
  { name:"Charizard", stars:"⭐⭐⭐⭐⭐", time:"3m 40s"  },
  { name:"Lapras",    stars:"⭐⭐⭐",    time:"14m 20s" },
  { name:"Raikou",    stars:"⭐⭐⭐⭐",   time:"9m 05s"  },
  { name:"Dragonite", stars:"⭐⭐⭐⭐⭐", time:"5m 12s"  },
  { name:"Lucario",   stars:"⭐⭐⭐",    time:"11m 33s" },
  { name:"Ho‑Oh",     stars:"⭐⭐⭐⭐⭐", time:"18m 50s" },
  { name:"Gyarados",  stars:"⭐⭐⭐⭐",   time:"7m 22s"  }
];

const EVENTS = [
  { icon:"🌟", name:"Community Day",    time:"Saturday 6:00 PM" },
  { icon:"🔦", name:"Spotlight Hour",   time:"Saturday 1:00 PM" },
  { icon:"🥚", name:"Hatch-a-thon",     time:"Sunday 10:00 AM"  },
  { icon:"🏆", name:"GO Battle League", time:"Ongoing"           },
];

const NOTIFICATIONS = [
  { icon:"⭐", title:"Wishlist Match!",       sub:"Dialga listed nearby for $80" },
  { icon:"⚔️", title:"Raid Starting Soon",   sub:"Mewtwo 5★ — 5 minutes left"   },
  { icon:"💰", title:"Price Drop Alert",      sub:"Charizard V dropped to $180"   },
  { icon:"💬", title:"New Message",           sub:"PokeTrader91: Is it available?" },
];

const TRADERS = [
  { name:"PokeTrader91", badge:"Verified", has:"Dialga"   },
  { name:"ShinyHunter",  badge:"Pro",      has:"Umbreon"  },
  { name:"CardMaster",   badge:"Trusted",  has:"Charizard"},
];

const CHAT_CONTACTS = [
  { name:"PokeTrader91", avatar:"🎮", preview:"Is the Rayquaza still available?" },
  { name:"ShinyHunter",  avatar:"✨", preview:"Would you take $700?"             },
  { name:"CardKingAU",    avatar:"👑", preview:"Can you bundle the Gengar and Umbreon?" },
  { name:"MintMaster",    avatar:"🧼", preview:"Is your Blastoise EX near mint?" },
  { name:"VaultCollector",avatar:"🗄️", preview:"Happy to trade if you’re interested." },
  { name:"RetroRipper",   avatar:"📦", preview:"Got pics of the Lugia GX?" },
  { name:"EeveeEnthusiast",avatar:"🦊", preview:"Would you swap for my Sylveon VMAX?" },
  { name:"GoldStarGuru",  avatar:"⭐", preview:"$380 is my best offer on Greninja." },
  { name:"TCGDownUnder",  avatar:"🇦🇺", preview:"Still chasing that Charizard VSTAR!" },
  { name:"PackBreaker",   avatar:"💥", preview:"Can pick up locally if you're nearby." }
];

const CARD_SCAN_RESULTS = [
  { name:"Charizard VMAX",   value:"$210 AUD", rarity:"Rare Holo", set:"Sword & Shield" },
  { name:"Pikachu V",        value:"$45 AUD",  rarity:"Ultra Rare", set:"Vivid Voltage"  },
  { name:"Mewtwo GX",        value:"$120 AUD", rarity:"GX Holo",    set:"Unbroken Bonds" },
  { name:"Rayquaza EX",      value:"$88 AUD",  rarity:"Ex Holo",    set:"Roaring Skies"  },
  { name:"Gengar VMAX",       value:"$165 AUD", rarity:"Secret Rare",     set:"Fusion Strike" },
  { name:"Umbreon V",         value:"$52 AUD",  rarity:"Ultra Rare",      set:"Evolving Skies" },
  { name:"Blastoise EX",      value:"$95 AUD",  rarity:"Ex Holo",         set:"XY Base Set" },
  { name:"Lugia GX",          value:"$130 AUD", rarity:"GX Ultra Rare",   set:"Lost Thunder" },
  { name:"Charizard VSTAR",   value:"$180 AUD", rarity:"Rainbow Rare",    set:"Brilliant Stars" },
  { name:"Sylveon VMAX",      value:"$110 AUD", rarity:"Full Art",        set:"Evolving Skies" },
  { name:"Greninja Gold Star",value:"$420 AUD", rarity:"Gold Star",       set:"POP Series 3" },
  { name:"Arceus V",          value:"$40 AUD",  rarity:"Ultra Rare",      set:"Brilliant Stars" }
];

/* ── STATE ── */
let wishlist        = ["Dialga","Umbreon"];
let collection      = [];
let marketFilter    = "all";
let currentChat     = null;
let chatHistories   = { 
  PokeTrader91: [
    { from:"them", text:"Is the Rayquaza still available?" },
    { from:"me",   text:"Yes, it's available!" },
  ],
  ShinyHunter: [
    { from:"them", text:"Would you take $700?" },
  ]
};
let raidSeconds     = 900; // 15 min


/* =========================================
   AI‑STYLE BOT REPLY SYSTEM
   ========================================= */

/* 🔮 AI reply generator */
function aiReply(message) {
  const msg = message.toLowerCase();

  // Keyword reactions
  if (msg.includes("price")) return "I can work with the price a little if you're serious.";
  if (msg.includes("condition")) return "Condition is solid — I can send more pics if you want.";
  if (msg.includes("trade")) return "I'm open to trades. What do you have?";
  if (msg.includes("available")) return "Yep, it's still available right now.";
  if (msg.includes("meet")) return "I can meet later today if that helps.";

  // Natural fallback replies
  const genericReplies = [
    "Sounds good — what are you thinking.",
    "I can do that. Want to continue.",
    "Let me know what you need.",
    "I’m flexible — tell me your offer.",
    "Sure thing, happy to chat.",
    "I can work with that.",
    "Want to see more photos.",
    "I’m online now if you want to sort it out."
  ];

  return genericReplies[Math.floor(Math.random() * genericReplies.length)];
}

/* 🤖 Bot response wrapper */
function botRespondsTo(user, message) {
  return {
    from: "them",
    text: aiReply(message)
  };
}

/* 💬 Chat send handler */
function sendMessage(to, text) {
  // push user message
  chatHistories[to].push({ from:"me", text });

  // AI bot reply
  const botReply = botRespondsTo(to, text);

  setTimeout(() => {
    chatHistories[to].push(botReply);
    updateChatUI();
  }, 500 + Math.random() * 500); // natural delay
}
