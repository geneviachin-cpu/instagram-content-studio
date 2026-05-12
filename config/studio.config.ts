// ============================================================
// INSTAGRAM CONTENT STUDIO — GENEVIA CHIN / WONKIE
// ============================================================

export const studio = {
  // --- Creator Identity ---
  creator: {
    name: "Genevia Chin",
    handle: "@geneviachin",
    brandName: "Wonkie",
    followerCount: "730",
    niche: "food founder + personal development",
    nicheDescription:
      "Building Wonkie — a weird-flavoured ice cream brand — and documenting the real, unfiltered journey of doing it. Curious ideas, real pivots, life in your late 20s.",
    instagramUrl: "https://www.instagram.com/geneviachin/",
    brandInstagram: "@wonkieicream",
  },

  // --- Brand Voice ---
  voice: {
    tone: "Playful with depth — curious, genuine, adventurous, thoughtful. Warm like a friend who notices beautiful things and says 'come, let's see what happens.' Two modes: ALL CAPS for big story hooks, lowercase for intimate quiet moments. Never polished or performative. Always honest about the messy middle.",
    rules: [
      "Write in first-person, conversational — like talking to a curious friend",
      "Two modes: ALL CAPS for big story hooks (e.g. 'QUITTING MY ENGINEERING JOB'), lowercase for intimate vulnerable moments (e.g. 'regret this', 'starting over...')",
      "Short punchy statements — don't over-explain, let the moment speak",
      "Share the real: doubts, regrets, pivots, creative struggles — not just wins",
      "Never fake luxury, hustle culture, or 'girl boss' energy",
      "Never performative perfection or forced motivational content",
      "No AI-sounding phrases: 'game-changer', 'journey', 'dive into', 'I'm excited to share', 'revolutionary'",
      "Playful with depth — fun but not chaotic, thoughtful but not serious",
      "Curious questions feel genuine, not clickbait",
      "Content test: does this make someone feel more curious, playful, brave, grateful, or alive? If no → don't post",
    ],
    contentPillars: [
      "Building Wonkie Wonderland (35%) — founder BTS, wins & fails, rebrand journey, leadership struggles, business lessons, burnout moments, vulnerable founder realities",
      "Curious Living (20%) — thoughtful life moments, weird observations, life philosophy, gratitude, playful perspectives, 'what if we looked at life this way?'",
      "Playful Exploration (20%) — travel & food adventures, nature moments, spontaneous discoveries, sensory experiences",
      "Confessions of an Ice Cream Artist (15%) — creative struggles, fear & insecurity, burnout realities, business mistakes, vulnerable storytelling",
      "Curiosity Experiments (10%) — weird flavour experiments, 'Will it Wonkie?', random adventures, trying unexpected things",
    ],
  },

  // --- Links ---
  links: {
    primary: "",
    primaryLabel: "",
    secondary: "",
    secondaryLabel: "",
  },

  // --- Carousel Branding ---
  carousel: {
    brandName: "Wonkie",
    creatorFullName: "Genevia Chin",
    handle: "@geneviachin",
    accentColor: "#ff7bb6",     // Wonkie Bright Bubblegum Pink
    secondaryColor: "#e2f75e",  // Wonkie Light Lime
    headshot: "/assets/headshot.png",
  },

  // --- Brand Colours (from Wonkie Brand Guide 2023) ---
  brand: {
    pink: "#ff7bb6",       // Bright Bubblegum Pink (primary)
    lime: "#e2f75e",       // Light Lime (primary)
    pinkLight: "#ffb0d3",  // Soft pink (secondary)
    limeLight: "#f3fcbf",  // Pale lime (secondary)
    oliveDark: "#465f25",  // Dark olive (secondary)
    black: "#000000",
    white: "#ffffff",
  },

  // --- Competitor Instagram Accounts ---
  competitors: [
    { name: "Zhysin", handle: "@zhysin", url: "https://www.instagram.com/zhysin/" },
    { name: "Karo Crafts", handle: "@karocrafts", url: "https://www.instagram.com/karocrafts/" },
    { name: "Ingck", handle: "@ingck", url: "https://www.instagram.com/ingck/" },
    { name: "Marimiqadzze", handle: "@marimiqadzze", url: "https://www.instagram.com/marimiqadzze/" },
    { name: "Crust by Carson", handle: "@crustbycarson", url: "https://www.instagram.com/crustbycarson/" },
    { name: "Wonkie Ice Cream", handle: "@wonkieicream", url: "https://www.instagram.com/wonkieicream/", isOwn: true },
  ],

  // --- Inspiration Topics ---
  inspiration: {
    audienceDescription:
      "Curious people who want to explore life more creatively, consciously, and courageously — dreamers with practical lives, creatives or hidden creatives, entrepreneurs finding their way, people feeling stuck in routine, those wanting permission to play again",
    focusTopics: [
      "indie food brands and founder journeys",
      "building in public — the real messy version",
      "curiosity and playfulness in adult life",
      "small business reality (not the glamorous version)",
      "conscious growth and life pivots",
      "weird and creative food concepts",
      "romanticising everyday life",
      "nature, wonder, and slow living",
    ],
  },
};

// --- Helpers ---
export function creatorContext(): string {
  const { creator } = studio;
  return `${creator.name} (${creator.handle}) — building ${creator.brandName}, ${creator.followerCount} followers, ${creator.niche}. ${creator.nicheDescription}`;
}

export function voiceRules(): string {
  return studio.voice.rules.map((r) => `- ${r}`).join("\n");
}

export function contentPillars(): string {
  return studio.voice.contentPillars.map((p, i) => `${i + 1}. ${p}`).join("\n");
}
