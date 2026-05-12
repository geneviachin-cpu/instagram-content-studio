"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, Loader2, Copy, Check, RefreshCw, Hash } from "lucide-react";

interface CaptionResult {
  caption: string;
  hashtags: string[];
  ctaLine: string;
  wordCount: number;
  tone: string;
}

function CaptionContent() {
  const searchParams = useSearchParams();
  const [idea, setIdea] = useState(searchParams.get("idea") || "");
  const [context, setContext] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CaptionResult | null>(null);
  const [variations, setVariations] = useState<CaptionResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  const generate = async () => {
    if (!idea.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/captions-gen/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idea, context }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Failed to generate"); return; }
      setResult(data.caption);
      setVariations(data.variations || []);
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
        <h1 className="text-2xl font-bold">Caption Studio</h1>
        <p className="text-muted-foreground">From idea to ready-to-post caption in your voice</p>
      </div>

      <Card>
        <CardContent className="pt-6 space-y-4">
          <div>
            <label className="text-sm font-medium mb-2 block">Post idea or hook</label>
            <Input
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="e.g. QUITTING MY ENGINEERING JOB TO START AN ICE CREAM BUSINESS"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-2 block">
              Any context or details? <span className="text-muted-foreground font-normal">(optional)</span>
            </label>
            <Textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              placeholder="e.g. I want to share the moment I told my manager. It was awkward but also kind of freeing..."
              rows={4}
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
              <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Writing caption...</>
            ) : (
              <><MessageSquare className="h-4 w-4 mr-2" />Generate Caption</>
            )}
          </Button>
          {error && <p className="text-sm text-destructive">{error}</p>}
        </CardContent>
      </Card>

      {result && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Generated Caption</h2>
            <Button variant="outline" size="sm" onClick={generate} disabled={loading}>
              <RefreshCw className="h-3 w-3 mr-1" /> Rewrite
            </Button>
          </div>

          <Card className="border-pink-500/30">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-pink-400" />
                  Caption
                  <Badge variant="outline" className="text-xs">{result.tone}</Badge>
                </CardTitle>
                <Button
                  variant="outline" size="sm"
                  onClick={() => copyText("caption", result.caption + "\n\n" + result.hashtags.join(" "))}
                >
                  {copied === "caption" ? <><Check className="h-3 w-3 mr-1 text-green-400" />Copied</> : <><Copy className="h-3 w-3 mr-1" />Copy all</>}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <Textarea
                value={result.caption}
                onChange={(e) => setResult(prev => prev ? { ...prev, caption: e.target.value } : null)}
                rows={10}
                className="text-sm"
              />
              <p className="text-xs text-muted-foreground">{result.wordCount} words</p>

              <div>
                <p className="text-sm font-medium mb-2 flex items-center gap-1">
                  <Hash className="h-3.5 w-3.5 text-pink-400" />
                  Hashtags
                </p>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {result.hashtags.map((tag, i) => (
                    <Badge key={i} variant="outline" className="text-xs text-pink-400 border-pink-500/30">{tag}</Badge>
                  ))}
                </div>
                <button
                  onClick={() => copyText("hashtags", result.hashtags.join(" "))}
                  className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
                >
                  {copied === "hashtags" ? <><Check className="h-3 w-3" />Copied</> : <><Copy className="h-3 w-3" />Copy hashtags</>}
                </button>
              </div>

              {result.ctaLine && (
                <div className="p-3 rounded-lg bg-muted/30 border border-border">
                  <p className="text-xs text-muted-foreground mb-1 font-medium">Suggested CTA (add to first comment)</p>
                  <p className="text-sm">{result.ctaLine}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {variations.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-muted-foreground">Alternative versions</h3>
              {variations.map((v, i) => (
                <Card key={i} className="border-border hover:border-pink-500/30 transition-colors">
                  <CardContent className="pt-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">{v.tone}</Badge>
                      <button
                        onClick={() => copyText(`var-${i}`, v.caption)}
                        className="text-xs text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors"
                      >
                        {copied === `var-${i}` ? <><Check className="h-3 w-3" />Copied</> : <><Copy className="h-3 w-3" />Copy</>}
                      </button>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-4">{v.caption}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function CaptionsPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-64 text-muted-foreground">Loading...</div>}>
      <CaptionContent />
    </Suspense>
  );
}
