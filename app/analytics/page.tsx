"use client";

import { useCallback, useEffect, useState } from "react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Users, Eye, MessageCircle, TrendingUp, RefreshCw } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { supabase } from "@/lib/supabase";

interface PostStat {
  title: string;
  likes: number;
  comments: number;
  reach: number;
  saves: number;
  format: string;
  date: string;
}

interface AnalyticsData {
  followers: number;
  followersGrowth: number;
  avgLikes: number;
  avgComments: number;
  avgReach: number;
  topPosts: PostStat[];
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { data: snapshots } = await supabase
        .from("analytics_snapshots")
        .select("*")
        .eq("platform", "instagram")
        .order("date", { ascending: false })
        .limit(1);

      if (snapshots && snapshots.length > 0) {
        const metrics = snapshots[0].metrics as Record<string, unknown>;
        setData(metrics as unknown as AnalyticsData);
      } else {
        setError("No analytics data yet. Connect your Instagram Graph API in .env.local to pull real data.");
      }
    } catch {
      setError("Failed to load analytics");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAnalytics(); }, [fetchAnalytics]);

  if (loading) return <div className="flex items-center justify-center h-64 text-muted-foreground">Loading analytics...</div>;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Analytics</h1>
          <p className="text-muted-foreground">Instagram performance — know what to make more of</p>
        </div>
        <Button variant="outline" onClick={fetchAnalytics} disabled={loading}>
          <RefreshCw className="h-4 w-4 mr-2" /> Refresh
        </Button>
      </div>

      {error ? (
        <Card>
          <CardContent className="pt-6 space-y-3">
            <p className="text-muted-foreground">{error}</p>
            <div className="p-4 rounded-lg bg-muted/30 border border-border space-y-2">
              <p className="text-sm font-medium">To connect Instagram analytics:</p>
              <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                <li>Create a Facebook App at developers.facebook.com</li>
                <li>Add Instagram Graph API product</li>
                <li>Get your Instagram Business Account ID</li>
                <li>Add <code className="text-xs bg-muted px-1 py-0.5 rounded">INSTAGRAM_ACCESS_TOKEN</code> and <code className="text-xs bg-muted px-1 py-0.5 rounded">INSTAGRAM_ACCOUNT_ID</code> to .env.local</li>
              </ol>
              <p className="text-xs text-muted-foreground mt-2">Your account must be a Business or Creator account on Instagram.</p>
            </div>
          </CardContent>
        </Card>
      ) : data && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard title="Followers" value={data.followers.toLocaleString()} icon={Users} />
            <StatsCard title="Avg Likes" value={data.avgLikes.toLocaleString()} icon={Heart} description="per post" />
            <StatsCard title="Avg Comments" value={data.avgComments.toLocaleString()} icon={MessageCircle} description="per post" />
            <StatsCard title="Avg Reach" value={data.avgReach.toLocaleString()} icon={Eye} description="per post" />
          </div>

          {data.topPosts && data.topPosts.length > 0 && (
            <>
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <TrendingUp className="h-4 w-4" style={{ color: "#ff7bb6" }} />
                    Top Performing Posts
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={data.topPosts.slice(0, 8).map(p => ({
                      name: p.title.length > 20 ? p.title.slice(0, 20) + "..." : p.title,
                      likes: p.likes,
                      comments: p.comments,
                    }))}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="name" tick={{ fontSize: 10, fill: "#94A3B8" }} angle={-20} textAnchor="end" height={70} />
                      <YAxis tick={{ fill: "#94A3B8" }} />
                      <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: "8px" }} />
                      <Bar dataKey="likes" fill="#ff7bb6" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="comments" fill="#e2f75e" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="space-y-2">
                <h2 className="text-lg font-semibold">What&apos;s working</h2>
                {data.topPosts.slice(0, 5).map((post, i) => (
                  <Card key={i} className="border-border hover:border-pink-500/20 transition-colors">
                    <CardContent className="pt-4 flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium">{post.title}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{post.format} · {post.date}</p>
                      </div>
                      <div className="flex gap-4 text-sm text-right">
                        <div><p className="font-medium text-pink-400">{post.likes.toLocaleString()}</p><p className="text-xs text-muted-foreground">likes</p></div>
                        <div><p className="font-medium">{post.comments.toLocaleString()}</p><p className="text-xs text-muted-foreground">comments</p></div>
                        <div><p className="font-medium">{post.saves?.toLocaleString() || "—"}</p><p className="text-xs text-muted-foreground">saves</p></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
