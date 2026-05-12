import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { creatorContext, voiceRules } from "@/config/studio.config";

const client = new Anthropic();

export async function POST(req: NextRequest) {
  try {
    const { idea, duration, style, context } = await req.json();

    const message = await client.messages.create({
      model: "claude-opus-4-5",
      max_tokens: 2000,
      system: `You are writing Reel scripts for ${creatorContext()}.

Her voice rules:
${voiceRules()}

Her Reels are documentary-style, raw, and story-driven. She lets real moments breathe. Think: QUITTING MY ENGINEERING JOB, WHY WE DECIDED TO REBRAND. Honest, specific, never performative.`,
      messages: [{
        role: "user",
        content: `Write a ${duration}-second Reel script for: "${idea}"
Style: ${style}
${context ? `Context: "${context}"` : ""}

Return JSON:
{
  "hook": "the very first line / text overlay that stops the scroll",
  "sections": [
    {
      "timecode": "0:00",
      "direction": "what the viewer sees / camera direction",
      "voiceover": "what she says or text overlay"
    }
  ],
  "endCard": "closing line / CTA",
  "totalSeconds": ${duration},
  "style": "${style}"
}

Split into ${Math.ceil(duration / 10)} sections roughly. Keep voiceover lines SHORT — punchy, breathable. Return ONLY valid JSON, no markdown.`
      }],
    });

    const content = message.content[0];
    if (content.type !== "text") throw new Error("Unexpected response");
    const script = JSON.parse(content.text);
    return NextResponse.json({ script });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to generate script" }, { status: 500 });
  }
}
