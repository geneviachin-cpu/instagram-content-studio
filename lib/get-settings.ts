import { getSupabase } from "@/lib/supabase";
import { studio } from "@/config/studio.config";

export interface StudioSettings {
  voice_tone?: string;
  voice_rules?: string[];
  content_pillars?: string[];
  objectives?: string[];
  avoid?: string[];
  target_audience?: string;
  posting_goal?: string;
}

export async function getSettings(): Promise<StudioSettings> {
  try {
    const supabase = getSupabase();
    const { data } = await supabase
      .from("studio_settings")
      .select("key, value");
    const settings: StudioSettings = {};
    for (const row of data || []) {
      (settings as Record<string, unknown>)[row.key] = row.value;
    }
    return settings;
  } catch {
    return {};
  }
}

export function buildVoicePrompt(settings: StudioSettings): string {
  const tone = settings.voice_tone || studio.voice.tone;
  const rules = settings.voice_rules || studio.voice.rules;
  const avoid = settings.avoid || [];
  const pillars = settings.content_pillars || studio.voice.contentPillars;
  const objectives = settings.objectives || [];

  return `
VOICE & TONE: ${tone}

WRITING RULES:
${rules.map((r) => `- ${r}`).join("\n")}

CONTENT PILLARS:
${pillars.map((p, i) => `${i + 1}. ${p}`).join("\n")}

${objectives.length > 0 ? `CREATOR OBJECTIVES:\n${objectives.map((o) => `- ${o}`).join("\n")}` : ""}

${avoid.length > 0 ? `ALWAYS AVOID:\n${avoid.map((a) => `- ${a}`).join("\n")}` : ""}
`.trim();
}
