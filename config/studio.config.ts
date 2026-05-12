// ============================================================
// INSTAGRAM CONTENT STUDIO — YOUR CONFIGURATION
// ============================================================
// Fill in your details below. The AI reads this file for every
// generation — captions, reels, ideation, carousels, etc.
// ============================================================

export const studio = {
  // --- Creator Identity ---
  creator: {
    name: "Your Name",
    handle: "@yourhandle",
    brandName: "Your Brand",
    followerCount: "0",
    niche: "your niche",
    nicheDescription:
      "What you create content about and what makes you different.",
    instagramUrl: "https://www.instagram.com/yourhandle/",
    brandInstagram: "@yourbrandhandle",
  },

  // --- Brand Voice ---
  voice: {
    tone: "warm, honest, conversational — write like you're talking to a friend",
    rules: [
      "First-person, conversational — write like you're talking to a friend",
      "Short punchy statements — don't over-explain",
      "Share the real: doubts, pivots, not just the wins",
      "No polished influencer language or generic hustle-culture phrases",
      "No AI-sounding phrases like 'game-changer', 'dive into', 'I'm excited to share'",
      "Let the moment speak — don't perform emotions",
    ],
    contentPillars: [
      "Behind the scenes of building your brand",
      "Personal growth and life moments",
      "Your niche topic #1",
      "Your niche topic #2",
      "Honest realities (what worked, what didn't)",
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
    brandName: "Your Brand",
    creatorFullName: "Your Name",
    handle: "@yourhandle",
    accentColor: "#4F6AFF",     // Change to your brand colour
    secondaryColor: "#e2f75e",  // Change to your secondary colour
    headshot: "/assets/headshot.png",
  },

  // --- Brand Colours ---
  brand: {
    primary: "#4F6AFF",    // Your primary colour
    secondary: "#e2f75e",  // Your secondary colour
    black: "#000000",
    white: "#ffffff",
  },

  // --- Competitor Instagram Accounts ---
  // Add accounts you want to track. Add isOwn: true for your own brand account.
  competitors: [
    { name: "Competitor 1", handle: "@competitor1", url: "https://www.instagram.com/competitor1/" },
    { name: "Competitor 2", handle: "@competitor2", url: "https://www.instagram.com/competitor2/" },
  ],

  // --- Inspiration Topics ---
  inspiration: {
    audienceDescription:
      "describe your target audience here",
    focusTopics: [
      "your niche topic",
      "related topic 1",
      "related topic 2",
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
