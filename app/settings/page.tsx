"use client";

import { useCallback, useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Settings, Save, Loader2, Check, Plus, X } from "lucide-react";
import { studio } from "@/config/studio.config";

interface StudioSettings {
  voice_tone: string;
  voice_rules: string[];
  content_pillars: string[];
  objectives: string[];
  avoid: string[];
  target_audience: string;
  posting_goal: string;
}

const DEFAULTS: StudioSettings = {
  voice_tone: studio.voice.tone,
  voice_rules: studio.voice.rules,
  content_pillars: studio.voice.contentPillars,
  objectives: [
    "Build awareness for Wonkie ice cream brand",
    "Grow from 730 to 2000 followers",
    "Post consistently — at least 3x per week",
    "Attract people who love indie food brands and real stories",
  ],
  avoid: [
    "Generic hustle-culture content",
    "Overly polished influencer tone",
    "AI-sounding phrases",
    "Posting without a real point of view",
  ],
  target_audience: studio.inspiration.audienceDescription,
  posting_goal: "3x per week — 2 Reels + 1 carousel or static",
};

function ListEditor({
  label,
  items,
  onChange,
  placeholder,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder: string;
}) {
  const [newItem, setNewItem] = useState("");

  const add = () => {
    if (!newItem.trim()) return;
    onChange([...items, newItem.trim()]);
    setNewItem("");
  };

  const remove = (i: number) => onChange(items.filter((_, idx) => idx !== i));

  const update = (i: number, val: string) =>
    onChange(items.map((item, idx) => (idx === i ? val : item)));

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium">{label}</label>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-start gap-2">
            <Input
              value={item}
              onChange={(e) => update(i, e.target.value)}
              className="text-sm"
            />
            <button
              onClick={() => remove(i)}
              className="p-2 text-muted-foreground hover:text-destructive transition-colors shrink-0"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <Input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder={placeholder}
          className="text-sm"
          onKeyDown={(e) => e.key === "Enter" && add()}
        />
        <Button variant="outline" size="sm" onClick={add}>
          <Plus className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<StudioSettings>(DEFAULTS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);

  // Safely convert a value that might be an array OR a newline-separated string
  const toArray = (v: unknown): string[] => {
    if (Array.isArray(v)) return v as string[];
    if (typeof v === "string" && v.trim()) return v.split("\n").map((s) => s.trim()).filter(Boolean);
    return [];
  };

  const fetchSettings = useCallback(async () => {
    try {
      const res = await fetch("/api/settings");
      const data = await res.json();
      if (data.settings) {
        const s = data.settings;
        setSettings((prev) => ({
          ...prev,
          ...(s.voice_tone ? { voice_tone: s.voice_tone as string } : {}),
          ...(s.voice_rules ? { voice_rules: toArray(s.voice_rules) } : {}),
          ...(s.content_pillars ? { content_pillars: toArray(s.content_pillars) } : {}),
          ...(s.objectives ? { objectives: toArray(s.objectives) } : {}),
          ...(s.avoid ? { avoid: toArray(s.avoid) } : {}),
          ...(s.target_audience ? { target_audience: s.target_audience as string } : {}),
          ...(s.posting_goal ? { posting_goal: s.posting_goal as string } : {}),
        }));
      }
    } catch { /* use defaults */ }
    finally { setLoading(false); }
  }, []);

  useEffect(() => { fetchSettings(); }, [fetchSettings]);

  const save = async (key: keyof StudioSettings, value: unknown) => {
    setSaving(key);
    try {
      await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, value }),
      });
      setSaved(key);
      setTimeout(() => setSaved(null), 2000);
    } catch { /* ignore */ }
    finally { setSaving(null); }
  };

  const SaveButton = ({ field }: { field: keyof StudioSettings }) => (
    <Button
      size="sm"
      onClick={() => save(field, settings[field])}
      disabled={saving === field}
      className="text-white"
      style={{ backgroundColor: "#ff7bb6" }}
    >
      {saving === field ? (
        <Loader2 className="h-3 w-3 animate-spin" />
      ) : saved === field ? (
        <><Check className="h-3 w-3 mr-1" />Saved</>
      ) : (
        <><Save className="h-3 w-3 mr-1" />Save</>
      )}
    </Button>
  );

  if (loading) return <div className="flex items-center justify-center h-64 text-muted-foreground">Loading settings...</div>;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Settings className="h-6 w-6" style={{ color: "#ff7bb6" }} />
          Studio Settings
        </h1>
        <p className="text-muted-foreground">Your voice, goals, and style — the AI reads these for every generation</p>
      </div>

      {/* Objectives */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">🎯 Your Objectives</CardTitle>
          <p className="text-sm text-muted-foreground">What you&apos;re trying to achieve on Instagram</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <ListEditor
            label="Goals"
            items={settings.objectives}
            onChange={(v) => setSettings((p) => ({ ...p, objectives: v }))}
            placeholder="e.g. Grow Wonkie brand awareness in Malaysia"
          />
          <div className="space-y-2">
            <label className="text-sm font-medium">Posting frequency goal</label>
            <Input
              value={settings.posting_goal}
              onChange={(e) => setSettings((p) => ({ ...p, posting_goal: e.target.value }))}
              placeholder="e.g. 3x per week — 2 Reels + 1 carousel"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Target audience</label>
            <Textarea
              value={settings.target_audience}
              onChange={(e) => setSettings((p) => ({ ...p, target_audience: e.target.value }))}
              rows={2}
              placeholder="Who are you trying to reach?"
            />
          </div>
          <SaveButton field="objectives" />
        </CardContent>
      </Card>

      <Separator />

      {/* Voice */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">🎤 Brand Voice & Tone</CardTitle>
          <p className="text-sm text-muted-foreground">How you sound — the AI matches this in every caption and script</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Overall tone</label>
            <Input
              value={settings.voice_tone}
              onChange={(e) => setSettings((p) => ({ ...p, voice_tone: e.target.value }))}
              placeholder="e.g. warm, honest, quietly brave"
            />
          </div>
          <ListEditor
            label="Writing rules"
            items={settings.voice_rules}
            onChange={(v) => setSettings((p) => ({ ...p, voice_rules: v }))}
            placeholder="e.g. Use lowercase for intimate moments"
          />
          <SaveButton field="voice_rules" />
        </CardContent>
      </Card>

      <Separator />

      {/* Content Pillars */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">🏛️ Content Pillars</CardTitle>
          <p className="text-sm text-muted-foreground">Your recurring themes — keep these focused so your feed has direction</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <ListEditor
            label="Pillars"
            items={settings.content_pillars}
            onChange={(v) => setSettings((p) => ({ ...p, content_pillars: v }))}
            placeholder="e.g. Behind the scenes at Wonkie"
          />
          <SaveButton field="content_pillars" />
        </CardContent>
      </Card>

      <Separator />

      {/* What to avoid */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">🚫 What to Avoid</CardTitle>
          <p className="text-sm text-muted-foreground">The AI will actively steer away from these in all generated content</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <ListEditor
            label="Avoid list"
            items={settings.avoid}
            onChange={(v) => setSettings((p) => ({ ...p, avoid: v }))}
            placeholder="e.g. Generic motivational quotes"
          />
          <SaveButton field="avoid" />
        </CardContent>
      </Card>
    </div>
  );
}
