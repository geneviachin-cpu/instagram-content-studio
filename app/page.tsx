"use client";

import { useCallback, useEffect, useState } from "react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { ContentStatusBadge } from "@/components/dashboard/content-status";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FileText, Calendar, Heart, Users, TrendingUp, ImageIcon } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { CalendarItem } from "@/lib/types";

interface InstagramStats {
  followers: number;
  following: number;
  postsCount: number;
  avgLikes: number;
  avgComments: number;
  reachEstimate: number;
}

export default function OverviewPage() {
  const [upcoming, setUpcoming] = useState<CalendarItem[]>([]);
  const [stats, setStats] = useState<InstagramStats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [calendarRes, analyticsRes] = await Promise.all([
        supabase
          .from("calendar_items")
          .select("*")
          .gte("scheduled_date", new Date().toISOString().split("T")[0])
          .order("scheduled_date", { ascending: true })
          .limit(5),
        supabase
          .from("analytics_snapshots")
          .select("*")
          .eq("platform", "instagram")
          .order("date", { ascending: false })
          .limit(1),
      ]);

      setUpcoming(calendarRes.data || []);

      if (analyticsRes.data && analyticsRes.data.length > 0) {
        const metrics = analyticsRes.data[0].metrics as Record<string, number>;
        setStats({
          followers: metrics.followers || 730,
          following: metrics.following || 852,
          postsCount: metrics.posts_count || 266,
          avgLikes: metrics.avg_likes || 0,
          avgComments: metrics.avg_comments || 0,
          reachEstimate: metrics.reach_estimate || 0,
        });
      } else {
        setStats({ followers: 730, following: 852, postsCount: 266, avgLikes: 0, avgComments: 0, reachEstimate: 0 });
      }
    } catch (err) {
      console.error("Failed to fetch overview data:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  if (loading) {
    return <div className="flex items-center justify-center h-64 text-muted-foreground">Loading...</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Overview</h1>
        <p className="text-muted-foreground">Your Instagram content command centre</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Followers" value={stats?.followers.toLocaleString() || "730"} icon={Users} />
        <StatsCard title="Posts" value={stats?.postsCount.toLocaleString() || "266"} icon={ImageIcon} />
        <StatsCard title="Avg Likes" value={stats?.avgLikes ? stats.avgLikes.toLocaleString() : "—"} icon={Heart} description="per post" />
        <StatsCard title="Upcoming" value={upcoming.length} icon={Calendar} description="scheduled" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <TrendingUp className="h-4 w-4" style={{ color: "#ff7bb6" }} />
              Quick Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { label: "Generate post ideas", href: "/ideation", desc: "AI-powered ideation in your voice" },
              { label: "Write a caption", href: "/captions", desc: "From idea to ready-to-post caption" },
              { label: "Script a Reel", href: "/reels", desc: "Documentary-style short scripts" },
              { label: "Create a carousel", href: "/carousels", desc: "Branded slide decks" },
            ].map((action) => (
              <a
                key={action.href}
                href={action.href}
                className="flex items-start gap-3 p-3 rounded-lg border border-border hover:border-pink-500/40 hover:bg-pink-500/5 transition-colors group"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium group-hover:text-pink-400 transition-colors">{action.label}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{action.desc}</p>
                </div>
              </a>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Calendar className="h-4 w-4" style={{ color: "#ff7bb6" }} />
              Upcoming Content
            </CardTitle>
          </CardHeader>
          <CardContent>
            {upcoming.length === 0 ? (
              <div className="text-center py-6">
                <p className="text-sm text-muted-foreground">Nothing scheduled yet.</p>
                <a href="/calendar" className="text-xs mt-2 inline-block" style={{ color: "#ff7bb6" }}>
                  Add to calendar →
                </a>
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Title</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {upcoming.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.title}</TableCell>
                      <TableCell className="text-muted-foreground">{item.scheduled_date}</TableCell>
                      <TableCell><ContentStatusBadge status={item.status} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="border-pink-500/20 bg-pink-500/5">
        <CardContent className="pt-6">
          <div className="flex items-start gap-3">
            <span className="text-2xl">🍦</span>
            <div>
              <p className="text-sm font-medium" style={{ color: "#ff7bb6" }}>Content pillars to stay consistent</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 mt-2">
                {[
                  "Building Wonkie (behind-the-scenes)",
                  "Life pivots & decisions",
                  "Weird flavours & food stories",
                  "Late 20s / personal growth",
                  "Honest business realities",
                ].map((pillar, i) => (
                  <p key={i} className="text-xs text-muted-foreground">• {pillar}</p>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
