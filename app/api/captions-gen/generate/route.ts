import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { creatorContext } from "@/config/studio.config";
import { getSettings, buildVoicePrompt } from "@/lib/get-settings";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const { idea, context } = await req.json();
    const settings = await getSettings();
    const voicePrompt = buildVoicePrompt(settings);

    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 3000,
      system: `You are writing Instagram captions for ${creatorContext()}.

${voicePrompt}

Study her real caption style: short punchy lines, line breaks for breath, lowercase for intimate moments, ALL CAPS for big hooks. She shares the real — not the polished version.`,
      messages: [{
        role: "user",
        content: `Write an Instagram caption for: "${idea}"
${context ? `Additional context: "${context}"` : ""}

Return JSON:
{
  "caption": {
    "caption": "full caption with line breaks, 150-300 words. Hook first, then story, then soft CTA.",
    "hashtags": ["15-20 relevant hashtags without #"],
    "ctaLine": "soft CTA for first comment",
    "wordCount": 0,
    "tone": "one word tone descriptor"
  },
  "variations": [
    { "caption": "shorter 80-120 word alternative", "hashtags": [], "ctaLine": "", "wordCount": 0, "tone": "" },
    { "caption": "third version with different hook", "hashtags": [], "ctaLine": "", "wordCount": 0, "tone": "" }
  ]
}

Return ONLY valid JSON, no markdown.`
      }],
    });

    const content = message.content[0];
    if (content.type !== "text") throw new Error("Unexpected response");
    const data = JSON.parse(content.text);
    if (data.caption) data.caption.wordCount = data.caption.caption.split(/\s+/).filter(Boolean).length;
    if (data.variations) data.variations = data.variations.map((v: { caption: string; wordCount: number }) => ({ ...v, wordCount: v.caption.split(/\s+/).filter(Boolean).length }));
    return NextResponse.json(data);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to generate caption" }, { status: 500 });
  }
}
