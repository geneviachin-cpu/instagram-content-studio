"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Loader2, Copy, Check, RefreshCw, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const CONTENT_PILLARS = [
  { value: "wonkie-build", label: "Building Wonkie" },
  { value: "life-pivot", label: "Life Pivots" },
  { value: "food-story", label: "Food Stories" },
  { value: "late-20s", label: "Late 20s Moments" },
  { value: "business-real", label: "Business Reality" },
  { value: "any", label: "Surprise me" },
];

const FORMATS = [
  { value: "reel", label: "Reel" },
  { value: "carousel", label: "Carousel" },
  { value: "single-post", label: "Single Post" },
  { value: "story-series", label: "Story Series" },
];

interface PostIdea {
  hook: string;
  angle: string;
  format: string;
  pillar: string;
  whyItWorks: string;
  captionOpener: string;
}

export default function IdeationPage() {
  const [pillar, setPillar] = useState("any");
  const [format, setFormat] = useState("reel");
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<PostIdea[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const generate = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ideation/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pillar, format, context }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Failed to generate"); return; }
      setIdeas(data.ideas || []);
    } catch {
      setError("Failed to connect to API");
    } finally {
      setLoading(false);
    }
  };

  const copyText = async (id: string, text: string) => {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Ideation</h1>
        <p className="text-muted-foreground">AI post ideas in your voice — never run dry again</p>
      </div>

      <Card>
        <CardContent className="pt-6 space-y-5">
          <div>
            <label className="text-sm font-medium mb-2 block">Content Pillar</label>
            <div className="flex flex-wrap gap-2">
              {CONTENT_PILLARS.map((p) => (
                <button
                  key={p.value}
                  onClick={() => setPillar(p.value)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium border transition-colors",
                    pillar === p.value
                      ? "border-pink-400 text-pink-400 bg-pink-500/10"
                      : "border-border text-muted-foreground hover:border-pink-400/50"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Format</label>
            <div className="flex flex-wrap gap-2">
              {FORMATS.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setFormat(f.value)}
                  className={cn(
                    "px-3 py-1.5 rounded-full text-sm font-medium border transition-colors",
                    format === f.value
                      ? "border-pink-400 text-pink-400 bg-pink-500/10"
                      : "border-border text-muted-foreground hover:border-pink-400/50"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">
              What&apos;s on your mind? <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <Textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="e.g. We just changed the Wonkie packaging and I'm not sure how people will react... or just leave blank for fresh ideas"
              rows={3}
            />
          </div>

          <Button
            onClick={generate}
            disabled={loading}
            className="w-full text-white"
            size="lg"
            style={{ backgroundColor: "#ff7bb6" }}
          >
            {loading ? (
              <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Generating ideas...</>
            ) : (
              <><Sparkles className="h-4 w-4 mr-2" />Generate Post Ideas</>
            )}
          </Button>

          {error && <p className="text-sm text-destructive">{error}</p>}
        </CardContent>
      </Card>

      {ideas.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Ideas ({ideas.length})</h2>
            <Button variant="outline" size="sm" onClick={generate} disabled={loading}>
              <RefreshCw className="h-3 w-3 mr-1" /> Regenerate
            </Button>
          </div>

          {ideas.map((idea, i) => (
            <Card key={i} className="border-pink-500/20 hover:border-pink-500/40 transition-colors">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-base leading-snug">{idea.hook}</CardTitle>
                  <div className="flex gap-2 shrink-0">
                    <Badge variant="outline" className="text-xs">{idea.format}</Badge>
                    <Badge variant="outline" className="text-xs text-pink-400 border-pink-500/30">{idea.pillar}</Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pt-0">
                <p className="text-sm text-muted-foreground">{idea.angle}</p>

                <div className="p-3 rounded-lg bg-muted/30 border border-border">
                  <p className="text-xs text-muted-foreground mb-1 font-medium">Caption opener</p>
                  <p className="text-sm font-mono">{idea.captionOpener}</p>
                  <button
                    onClick={() => copyText(`opener-${i}`, idea.captionOpener)}
                    className="mt-2 flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {copied === `opener-${i}` ? <><Check className="h-3 w-3" /> Copied</> : <><Copy className="h-3 w-3" /> Copy opener</>}
                  </button>
                </div>

                <p className="text-xs text-muted-foreground italic">{idea.whyItWorks}</p>

                <div className="flex gap-2">
                  <a
                    href={`/captions?idea=${encodeURIComponent(idea.hook)}`}
                    className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-md border border-pink-500/30 text-pink-400 hover:bg-pink-500/10 transition-colors"
                  >
                    Write caption <ArrowRight className="h-3 w-3" />
                  </a>
                  {idea.format === "reel" && (
                    <a
                      href={`/reels?idea=${encodeURIComponent(idea.hook)}`}
                      className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-md border border-border text-muted-foreground hover:border-pink-400/50 transition-colors"
                    >
                      Script Reel <ArrowRight className="h-3 w-3" />
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
