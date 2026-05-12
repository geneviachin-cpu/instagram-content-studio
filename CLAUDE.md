# Instagram Content Studio

> **If this is your first time here:** just say "set me up" and I'll walk you through everything — your brand, your voice, your API keys — one question at a time. You'll have a working studio in about 15 minutes.

---

## What this is

A personal AI-powered dashboard for Instagram creators. You get:
- **Ideation** — generate post ideas in your voice, across your content pillars
- **Captions** — AI-written captions that sound like you, with hashtags + variations
- **Reels** — scripted reels with hooks, timestamps, and direction notes
- **Carousels** — slide deck outlines in your brand style
- **Calendar** — plan and track your content schedule
- **Analytics** — track what's performing (requires Instagram Graph API)
- **Settings** — live brand voice controls the AI reads for every generation
- **Inspiration** — daily content ideas based on your niche

Everything the AI generates is shaped by your voice, your pillars, and your objectives — set once in the Settings page, updated any time.

---

## First-Time Setup Guide

Walk the user through this one step at a time. Ask one section, wait for answers, then move to the next. Don't dump everything at once.

### Step 1 — Creator Identity

Ask:
- "What's your name and your Instagram handle?"
- "Do you have a brand account too, or just the personal one?"
- "How many followers do you have right now? (Doesn't matter if it's small — just for context)"
- "What's your niche? Describe it in your own words."
- "What makes your content different from others in that space?"

Then update `config/studio.config.ts` → `creator` section with their answers.

### Step 2 — Brand Voice

Ask:
- "How would you describe how you write? (e.g. casual and funny, warm and honest, bold and direct)"
- "Is there anything you NEVER want to sound like? (e.g. hustle culture, overly polished, cringe motivational)"
- "Do you have any specific quirks in how you write captions or talk to your audience?"

Update `config/studio.config.ts` → `voice` section. Be specific — the more precise the rules, the better the AI output.

### Step 3 — Content Pillars

Ask:
- "What are the main themes you post about? Try to list 3–5."
- "Which one gets the most engagement from your audience?"

Update `config/studio.config.ts` → `voice.contentPillars`. Give each pillar a short emotional descriptor (e.g. "35% — behind the scenes, wins & fails").

### Step 4 — Brand Colours

Ask:
- "Do you have brand colours? Give me the hex codes if you know them."
- If they don't know: "What's your vibe — bright and fun? Dark and minimal? Earthy? I'll suggest some options."

Update `config/studio.config.ts` → `brand` and `carousel.accentColor`.

### Step 5 — Competitors

Ask:
- "Which Instagram accounts do you watch closely or benchmark against? Just give me the handles."
- "Do you have any other accounts of your own — like a brand page?"

Update `config/studio.config.ts` → `competitors`. Add `isOwn: true` for their own brand accounts.

### Step 6 — Headshot

Tell them:
> "Drop your photo at `public/assets/headshot.png` — square crop, at least 500×500px. This shows up on carousel slides. You can do this now or come back to it later."

### Step 7 — Environment Variables

Tell them you'll need 2 things to make it work (the rest are optional):

**Required:**

1. **Supabase** (free database):
   - Go to https://supabase.com → New project
   - Project Settings → API → copy the **Project URL** and **anon public** key
   - Then go to SQL Editor → New query → paste the contents of `supabase-schema.sql` → Run

2. **Anthropic API key** (powers all the AI):
   - Go to https://console.anthropic.com/settings/keys → Create key

3. **Dashboard password**:
   - Just pick any password — this is what they type to log in

**Optional (set up later):**
- `INSTAGRAM_ACCESS_TOKEN` + `INSTAGRAM_ACCOUNT_ID` — for real analytics from Instagram
- `GEMINI_API_KEY` — for visual idea generation
- `BLOTATO_API_KEY` — for direct publishing

Once you have the values, create the env file:
```bash
cp .env.local.example .env.local
```
Then fill in each value.

### Step 8 — Install & Run

```bash
npm install
npm run dev
```

Open http://localhost:3000 — it'll ask for the password they chose.

### Step 9 — Settings Page

Once it's running, send them to `/settings`. This is where the AI reads their brand voice. The defaults come from `studio.config.ts`, but they can tweak everything live here — objectives, writing rules, content pillars, things to avoid.

Tell them: **"This is your creative brief for the AI. The more specific you make it, the better every generation gets."**

### Step 10 — First Generation

Walk them to `/ideation`. Pick a content pillar, pick a format, add any context, and generate 5 ideas. From there they can click straight through to Captions or Reels for any idea they like.

---

## Deploy (Optional)

When they're ready to run it from anywhere (not just localhost):

```bash
npx vercel
```

Add all the `.env.local` values as environment variables in the Vercel dashboard. The studio will have a public URL they can open on any device.

---

## How It Works

| Layer | What it does |
|---|---|
| `config/studio.config.ts` | Creator identity, brand colours, competitors — edit once |
| Supabase `studio_settings` | Live AI settings (voice, pillars, objectives) — editable in the Settings page |
| `app/api/*/route.ts` | API routes — each calls Claude with the live settings as context |
| `lib/get-settings.ts` | Fetches settings from Supabase; falls back to config if empty |

Settings in Supabase override the config at runtime — so they can update their voice any time without touching code.
