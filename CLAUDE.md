# Instagram Content Studio — Setup Guide

A full-stack AI dashboard for Instagram creators. Handles ideation, captions, reel scripts, carousels, content calendar, analytics, and a Settings page where you configure your brand voice.

## First-Time Setup

Guide the user through setup step by step — one section at a time.

### Step 1: Creator Identity
Ask:
- Full name
- Instagram handle (e.g. @yourhandle)
- Brand name (if different from personal handle)
- Approximate follower count
- Niche (e.g. "food founder", "fitness coaching", "travel + lifestyle")
- One-line description of what makes their content different

Update `config/studio.config.ts` → `creator` section.

### Step 2: Brand Voice
Ask: "How would you describe your content style?" and "Are there phrases or tones you want to avoid?"

Update `config/studio.config.ts` → `voice` section.
Tip: the more specific the rules, the better the AI output.

### Step 3: Brand Colours
Ask for their primary and secondary hex colours.
Update `config/studio.config.ts` → `brand` and `carousel` sections.

### Step 4: Competitors
Ask: "Which Instagram accounts do you watch or benchmark against?"
Update `config/studio.config.ts` → `competitors` array.
Add `isOwn: true` for any accounts they personally own (e.g. a brand account).

### Step 5: Headshot
Tell the user: "Drop your headshot at `public/assets/headshot.png`. Square photo, at least 500×500px. Used on carousel slides."

### Step 6: Environment Variables
Guide them through:

1. **Supabase** (required — database):
   - Create a free project at https://supabase.com
   - Project Settings → API → copy URL + anon key
   - Run the contents of `supabase-schema.sql` in the SQL Editor

2. **Anthropic API** (required — all AI features):
   - Get a key at https://console.anthropic.com/settings/keys

3. **Instagram Graph API** (optional — analytics):
   - Requires a Facebook Developer App with Instagram Basic Display API
   - Set `INSTAGRAM_ACCESS_TOKEN` and `INSTAGRAM_ACCOUNT_ID` in `.env.local`

4. **Gemini API** (optional — visual ideas):
   - Get a key at https://aistudio.google.com/apikey

5. **Blotato** (optional — publishing):
   - Sign up at https://blotato.com

6. **Dashboard Password** (required):
   - Choose a password to protect the dashboard

Create `.env.local` from the example:
```bash
cp .env.local.example .env.local
```

### Step 7: Install & Run
```bash
npm install
npm run dev
```

Dashboard at http://localhost:3000

### Step 8: Settings Page
Once running, go to `/settings` in the dashboard. This is where the AI reads your brand voice, content pillars, objectives, and avoid list. Fill these in or use the defaults from `studio.config.ts`.

### Step 9: Deploy (Optional)
```bash
npx vercel
```
Add all `.env.local` values as environment variables in the Vercel dashboard.

## Architecture Notes

- **Next.js 16** (App Router, Turbopack)
- **All creator config** is in `config/studio.config.ts` — edit once, applies everywhere
- **AI settings** are also stored in Supabase `studio_settings` table (Settings page) — these override the config at runtime
- **Database schema** is in `supabase-schema.sql`
- **API routes** are in `app/api/` — they all call Claude (Anthropic) for generation
- **Password protection** is in `middleware.ts` — set `DASHBOARD_PASSWORD` in `.env.local`
