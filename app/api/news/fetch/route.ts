import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { getSupabase } from "@/lib/supabase";
import { studio, creatorContext, voiceRules } from "@/config/studio.config";

const client = new Anthropic();

export async function POST() {
  try {
    const today = new Date().toISOString().split("T")[0];

    const systemPrompt = `You are a content strategist for ${creatorContext()}.

Her voice rules:
${voiceRules()}

Generate a daily inspiration digest specifically tailored to her content pillars and audience.`;

    const userPrompt = `Today is ${today}. Generate a daily content inspiration digest for an Instagram creator who is:
- Building an indie ice cream brand called Wonkie
- Documenting real business pivots (left engineering to do this)
- Posting about life in her late 20s, personal growth, food creativity
- Audience: people interested in building something, indie food brands, life pivots

Topics to cover: ${studio.inspiration.focusTopics.join(", ")}
Audience: ${studio.inspiration.audienceDescription}

Return JSON:
{
  "date": "${today}",
  "top_insight": {
    "title": "the most relevant trend or insight for her content today",
    "body": "2-3 sentences explaining why this matters for her audience",
    "source_url": ""
  },
  "key_updates": [
    { "title": "update title", "body": "1-2 sentences", "source_url": "" }
  ],
  "post_ideas": [
    {
      "hook": "specific post hook in her voice (ALL CAPS for big, lowercase for intimate)",
      "angle": "what makes this post interesting, 1 sentence",
      "format": "reel OR carousel OR single-post"
    }
  ],
  "summary": "1 sentence summary of today's inspiration theme"
}

Generate 3 key_updates and 5 post_ideas. Return ONLY valid JSON.`;

    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 2000,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
    });

    const content = message.content[0];
    if (content.type !== "text") throw new Error("Unexpected response");
    const digest = JSON.parse(content.text);

    const supabase = getSupabase();
    await supabase.from("news_items").upsert({
      headline: digest.top_insight.title,
      source: "AI Digest",
      category: "digest",
      summary: JSON.stringify(digest),
      published_date: today,
      video_potential: true,
    });

    return NextResponse.json({ digest });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to generate inspiration" }, { status: 500 });
  }
}
