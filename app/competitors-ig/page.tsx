"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Users, RefreshCw } from "lucide-react";
import { studio } from "@/config/studio.config";
import { cn } from "@/lib/utils";

export default function CompetitorsPage() {
  const [loading, setLoading] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Competitors</h1>
          <p className="text-muted-foreground">Instagram accounts in your space</p>
        </div>
        <Button variant="outline" disabled={loading} onClick={() => setLoading(false)}>
          <RefreshCw className={cn("h-4 w-4 mr-2", loading && "animate-spin")} />
          Refresh
        </Button>
      </div>

      <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20">
        <p className="text-sm text-amber-400 font-medium">Instagram API limitation</p>
        <p className="text-xs text-muted-foreground mt-1">
          Instagram&apos;s Graph API only provides data for your own account. Competitor tracking shows public profile links — visit them manually or use a third-party tool like Metricool or Later for deeper competitor analytics.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {studio.competitors.map((account) => (
          <Card
            key={account.handle}
            className={cn(
              "hover:border-pink-500/30 transition-colors",
              account.isOwn && "border-pink-500/40 bg-pink-500/5"
            )}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-base">{account.name}</CardTitle>
                  <p className="text-xs text-muted-foreground mt-0.5">{account.handle}</p>
                </div>
                {account.isOwn && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-pink-500/20 text-pink-400 border border-pink-500/30">
                    Your brand
                  </span>
                )}
              </div>
            </CardHeader>
            <CardContent className="pt-0 space-y-3">
              <div className="flex gap-2">
                <a
                  href={account.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md border border-border hover:border-pink-400/50 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ExternalLink className="h-3 w-3" />
                  View on Instagram
                </a>
              </div>
              <div className="p-3 rounded-lg bg-muted/20 border border-border">
                <p className="text-xs text-muted-foreground">
                  Track manually: follower count, posting frequency, content formats that get most engagement, hashtags they use.
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Users className="h-4 w-4 text-pink-400" />
            What to track
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              { label: "Posting frequency", desc: "How often are they posting Reels vs carousels vs photos?" },
              { label: "Hook formulas", desc: "What text overlays get the most views?" },
              { label: "Engagement rate", desc: "Likes + comments ÷ followers × 100" },
              { label: "Hashtag strategy", desc: "Niche tags they use consistently" },
              { label: "Comment themes", desc: "What questions / reactions appear in comments?" },
              { label: "Content gaps", desc: "What are they NOT covering that you could own?" },
            ].map((item, i) => (
              <div key={i} className="p-3 rounded-lg border border-border bg-muted/10">
                <p className="text-sm font-medium">{item.label}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
