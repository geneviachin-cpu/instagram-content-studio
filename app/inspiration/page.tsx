"use client";

import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { RefreshCw, Zap, Lightbulb, ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface Digest {
  date: string;
  top_insight: { title: string; body: string; source_url: string };
  key_updates: Array<{ title: string; body: string; source_url: string }>;
  post_ideas: Array<{ hook: string; angle: string; format: string }>;
  summary: string;
}

export default function InspirationPage() {
  const [currentDigest, setCurrentDigest] = useState<Digest | null>(null);
  const [pastDigests, setPastDigests] = useState<Array<{ date: string; digest: Digest }>>([]);
  const [loading, setLoading] = useState(true);
  const [fetching, setFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expandedDates, setExpandedDates] = useState<Set<string>>(new Set());

  const fetchDigests = useCallback(async () => {
    const { data } = await supabase
      .from("news_items")
      .select("*")
      .eq("category", "digest")
      .order("published_date", { ascending: false })
      .limit(14);

    if (data?.length) {
      const today = new Date().toISOString().split("T")[0];
      const parsed: Array<{ date: string; digest: Digest }> = [];
      for (const item of data) {
        try {
          const digest = JSON.parse(item.summary);
          parsed.push({ date: item.published_date, digest });
        } catch { /* skip */ }
      }
      const todaysDigest = parsed.find((p) => p.date === today);
      setCurrentDigest(todaysDigest?.digest || null);
      setPastDigests(parsed.filter((p) => p.date !== today));
    }
    setLoading(false);
  }, []);

  useEffect(() => { fetchDigests(); }, [fetchDigests]);

  const handleGenerate = async () => {
    setFetching(true);
    setError(null);
    try {
      const res = await fetch("/api/news/fetch", { method: "POST" });
      const data = await res.json();
      if (res.ok && data.digest) { setCurrentDigest(data.digest); fetchDigests(); }
      else setError(data.error || "Failed");
    } catch { setError("Failed to generate"); }
    finally { setFetching(false); }
  };

  const toggleDate = (date: string) => {
    setExpandedDates((prev) => {
      const next = new Set(prev);
      next.has(date) ? next.delete(date) : next.add(date);
      return next;
    });
  };

  if (loading) return <div className="flex items-center justify-center h-64 text-muted-foreground">Loading...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Inspiration</h1>
          <p className="text-muted-foreground">Daily content ideas — no more blank page</p>
        </div>
        <Button onClick={handleGenerate} disabled={fetching} style={{ backgroundColor: "#ff7bb6", color: "white" }}>
          <RefreshCw className={cn("h-4 w-4 mr-2", fetching && "animate-spin")} />
          {fetching ? "Generating..." : "Generate Today's Ideas"}
        </Button>
      </div>

      {error && <div className="text-sm text-destructive bg-destructive/10 rounded-md px-3 py-2">{error}</div>}

      {currentDigest ? (
        <div className="space-y-4">
          <Card className="border-pink-500/20">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-yellow-400" />
                <CardTitle className="text-sm text-muted-foreground">Top Insight — {currentDigest.date}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <h2 className="text-lg font-semibold mb-2">{currentDigest.top_insight.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">{currentDigest.top_insight.body}</p>
            </CardContent>
          </Card>

          {currentDigest.post_ideas?.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Lightbulb className="h-4 w-4 text-pink-400" />
                  Post Ideas from Today
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {currentDigest.post_ideas.map((idea, i) => (
                    <div key={i} className="p-3 rounded-lg border border-pink-500/20 bg-pink-500/5">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-medium">{idea.hook}</p>
                        <Badge variant="outline" className="text-xs">{idea.format}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{idea.angle}</p>
                      <a
                        href={`/ideation?idea=${encodeURIComponent(idea.hook)}`}
                        className="mt-2 flex items-center gap-1 text-xs text-pink-400 hover:underline"
                      >
                        Develop this idea <ArrowRight className="h-3 w-3" />
                      </a>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {currentDigest.key_updates?.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm flex items-center gap-2">
                  <Lightbulb className="h-4 w-4" />
                  What&apos;s happening in your space
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {currentDigest.key_updates.map((update, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <Badge variant="outline" className="shrink-0 mt-0.5 text-xs">{i + 1}</Badge>
                      <div>
                        <p className="text-sm font-medium">{update.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{update.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        <Card>
          <CardContent className="pt-6 text-center py-12">
            <p className="text-muted-foreground">No ideas generated yet for today.</p>
            <p className="text-sm text-muted-foreground mt-1">Click &quot;Generate Today&apos;s Ideas&quot; to get fresh content inspiration.</p>
          </CardContent>
        </Card>
      )}

      {pastDigests.length > 0 && (
        <>
          <Separator />
          <h2 className="text-lg font-semibold">Previous Days</h2>
          <div className="space-y-2">
            {pastDigests.map(({ date, digest }) => (
              <Card key={date}>
                <button
                  className="w-full p-4 flex items-center justify-between text-left"
                  onClick={() => toggleDate(date)}
                >
                  <div>
                    <span className="text-sm font-medium">{date}</span>
                    <span className="text-xs text-muted-foreground ml-3">{digest.top_insight?.title}</span>
                  </div>
                  {expandedDates.has(date) ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
                </button>
                {expandedDates.has(date) && (
                  <CardContent className="pt-0 space-y-2">
                    {digest.post_ideas?.map((idea, i) => (
                      <div key={i} className="p-2 rounded border border-border text-sm">
                        <span className="font-medium">{idea.hook}</span>
                        <span className="text-muted-foreground ml-2 text-xs">{idea.angle}</span>
                      </div>
                    ))}
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
