"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Film, Loader2, Copy, Check, RefreshCw } from "lucide-react";

interface ReelScript {
  hook: string;
  sections: { timecode: string; direction: string; voiceover: string }[];
  endCard: string;
  totalSeconds: number;
  style: string;
}

function ReelContent() {
  const searchParams = useSearchParams();
  const [idea, setIdea] = useState(searchParams.get("idea") || "");
  const [duration, setDuration] = useState("30");
  const [style, setStyle] = useState("documentary");
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [script, setScript] = useState<ReelScript | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const generate = async () => {
    if (!idea.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/reels/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, duration: parseInt(duration), style, context }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Failed"); return; }
      setScript(data.script);
    } catch {
      setError("Failed to connect to API");
    } finally {
      setLoading(false);
    }
  };

  const copyScript = async () => {
    if (!script) return;
    const text = script.sections
      .map(s => `[${s.timecode}] ${s.voiceover}\n↳ ${s.direction}`)
      .join("\n\n");
    await navigator.clipboard.writeText(`HOOK: ${script.hook}\n\n${text}\n\nEND: ${script.endCard}`);
    setCopied("script");
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Reels Scripter</h1>
        <p className="text-muted-foreground">Documentary-style short scripts in your voice</p>
      </div>

      <Card>
        <CardContent className="pt-6 space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Reel idea or topic</label>
            <Input
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g. Why we decided to rebrand Wonkie"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Duration</label>
              <select
                className="w-full bg-transparent border border-border rounded-md px-3 py-2 text-sm"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
              >
                <option value="15">15 seconds</option>
                <option value="30">30 seconds</option>
                <option value="60">60 seconds</option>
                <option value="90">90 seconds</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Style</label>
              <select
                className="w-full bg-transparent border border-border rounded-md px-3 py-2 text-sm"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
              >
                <option value="documentary">Documentary (talking to camera)</option>
                <option value="text-overlay">Text overlay only</option>
                <option value="voiceover-broll">Voiceover + B-roll</option>
                <option value="storytime">Storytime</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">
              Extra context <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <Textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="Key moments, feelings, or details you want included..."
              rows={3}
            />
          </div>

          <Button
            onClick={generate}
            disabled={loading || !idea.trim()}
            className="w-full text-white"
            size="lg"
            style={{ backgroundColor: "#ff7bb6" }}
          >
            {loading ? (
              <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Writing script...</>
            ) : (
              <><Film className="h-4 w-4 mr-2" />Script This Reel</>
            )}
          </Button>
          {error && <p className="text-sm text-destructive">{error}</p>}
        </CardContent>
      </Card>

      {script && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              Script
              <Badge variant="outline">{script.totalSeconds}s</Badge>
              <Badge variant="outline" className="text-pink-400 border-pink-500/30">{script.style}</Badge>
            </h2>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={copyScript}>
                {copied === "script" ? <><Check className="h-3 w-3 mr-1 text-green-400" />Copied</> : <><Copy className="h-3 w-3 mr-1" />Copy script</>}
              </Button>
              <Button variant="outline" size="sm" onClick={generate} disabled={loading}>
                <RefreshCw className="h-3 w-3 mr-1" /> Rewrite
              </Button>
            </div>
          </div>

          <Card className="border-pink-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm text-pink-400">HOOK</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <p className="text-base font-semibold">{script.hook}</p>
            </CardContent>
          </Card>

          <div className="space-y-3">
            {script.sections.map((section, i) => (
              <Card key={i} className="border-border">
                <CardContent className="pt-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs font-mono">{section.timecode}</Badge>
                  </div>
                  <p className="text-sm font-medium">{section.voiceover}</p>
                  <p className="text-xs text-muted-foreground italic">↳ {section.direction}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-border">
            <CardContent className="pt-4">
              <p className="text-xs text-muted-foreground font-medium mb-1">END CARD / CTA</p>
              <p className="text-sm">{script.endCard}</p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}

export default function ReelsPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64 text-muted-foreground">Loading...</div>}>
      <ReelContent />
    </Suspense>
  );
}
