import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { creatorContext } from "@/config/studio.config";
import { getSettings, buildVoicePrompt } from "@/lib/get-settings";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const { pillar, format, context } = await req.json();
    const settings = await getSettings();
    const voicePrompt = buildVoicePrompt(settings);

    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 2000,
      system: `You are a creative Instagram content strategist for ${creatorContext()}.

${voicePrompt}

Generate post ideas that feel authentic to her — not generic creator content, but specific to building Wonkie and her real journey.`,
      messages: [{
        role: "user",
        content: `Generate 5 Instagram post ideas.
${pillar !== "any" ? `Content pillar focus: ${pillar}` : "Mix across her content pillars"}
Format preference: ${format}
${context ? `Context from her: "${context}"` : ""}

Return a JSON array of 5 ideas, each with:
{
  "hook": "text overlay or opening line in her style",
  "angle": "what this post is really about in 1-2 sentences",
  "format": "${format}",
  "pillar": "which content pillar",
  "whyItWorks": "why this resonates with her audience (1 sentence)",
  "captionOpener": "first 1-2 lines of caption in her voice"
}

Return ONLY valid JSON array, no markdown.`
      }],
    });

    const content = message.content[0];
    if (content.type !== "text") throw new Error("Unexpected response");
    const ideas = JSON.parse(content.text);
    return NextResponse.json({ ideas });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to generate ideas" }, { status: 500 });
  }
}
