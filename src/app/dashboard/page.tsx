"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  FileText,
  Video,
  Lightbulb,
  CheckCircle2,
  Clock,
  Send,
  Bookmark,
  ArrowRight,
  Copy,
  Calendar,
  Dna,
  Check,
  Plus,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { useAuth } from "@/context/auth-context";
import {
  getUserContent,
  getUserStats,
  getUserContentDna,
  CreatorStats,
} from "@/lib/data/content-store";
import { ContentItem, ContentDNA } from "@/types/database";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/components/ui/toast";
import { formatDate } from "@/lib/utils";

export default function DashboardPage() {
  const { user, profile } = useAuth();
  const [stats, setStats] = useState<CreatorStats | null>(null);
  const [recentContent, setRecentContent] = useState<ContentItem[]>([]);
  const [dna, setDna] = useState<ContentDNA | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const userId = user?.id;
        const [statsData, contentData, dnaData] = await Promise.all([
          getUserStats(userId),
          getUserContent(userId),
          getUserContentDna(userId),
        ]);
        setStats(statsData);
        setRecentContent(contentData.slice(0, 5));
        setDna(dnaData);
      } catch (err) {
        console.error("Dashboard data load error:", err);
      } finally {
        setIsLoading(false);
      }
    }
    loadDashboardData();
  }, [user]);

  const handleCopyContent = (item: ContentItem) => {
    const textToCopy = `${item.hook ? item.hook + "\n\n" : ""}${item.content}${
      item.cta ? "\n\n" + item.cta : ""
    }${item.hashtags?.length ? "\n\n" + item.hashtags.join(" ") : ""}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(item.id);
    toast.success("Copied to clipboard", `Copied "${item.title}"`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const displayName =
    profile?.display_name || user?.email?.split("@")[0] || "Creator";
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  return (
    <AppLayout>
      <div className="space-y-8 animate-in fade-in duration-300">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-2 border-b dark:border-zinc-800/60 border-[#e2e8f0]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-medium dark:text-zinc-400 dark:bg-zinc-800/80 dark:border-zinc-700/60 text-[#475569] bg-[#f1f5f9] border border-[#e2e8f0] px-2.5 py-0.5 rounded-full">
                {currentDate}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight dark:text-white text-[#0f172a]">
              Good to see you, {displayName}.
            </h1>
            <p className="text-xs sm:text-sm dark:text-zinc-400 text-[#475569] mt-1">
              Here is your content pipeline summary and latest generations.
            </p>
          </div>

          <Link href="/generate">
            <Button
              variant="primary"
              size="md"
              className="shrink-0 shadow-violet-500/20"
            >
              <Sparkles className="w-4 h-4 mr-1.5" />
              New Content
            </Button>
          </Link>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 className="text-xs font-semibold dark:text-zinc-400 text-[#64748b] uppercase tracking-wider mb-3">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            <Link href="/generate?type=Caption" className="group">
              <div className="rounded-xl dark:bg-zinc-900/60 dark:border-zinc-800/80 bg-white border border-[#e2e8f0] p-4 dark:hover:border-violet-500/30 hover:border-violet-400 hover:shadow-sm transition-all duration-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl dark:bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/20 bg-violet-50 text-violet-600 border border-violet-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold dark:text-white text-[#0f172a]">
                      Generate Caption
                    </h3>
                    <p className="text-[11px] dark:text-zinc-400 text-[#475569]">
                      Instagram &amp; YouTube
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#64748b] dark:text-zinc-500 dark:group-hover:text-violet-400 group-hover:text-violet-600 group-hover:translate-x-1 transition-all" />
              </div>
            </Link>

            <Link href="/generate?type=Reel+Script" className="group">
              <div className="rounded-xl dark:bg-zinc-900/60 dark:border-zinc-800/80 bg-white border border-[#e2e8f0] p-4 dark:hover:border-violet-500/40 hover:border-violet-400 hover:shadow-sm transition-all duration-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl dark:bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/20 bg-violet-50 text-violet-600 border border-violet-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Video className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold dark:text-white text-[#0f172a]">
                      Create Reel Script
                    </h3>
                    <p className="text-[11px] dark:text-zinc-400 text-[#475569]">
                      15s, 30s, 60s Breakdown
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#64748b] dark:text-zinc-500 dark:group-hover:text-violet-400 group-hover:text-violet-600 group-hover:translate-x-1 transition-all" />
              </div>
            </Link>

            <Link href="/generate?type=Content+Idea" className="group">
              <div className="rounded-xl dark:bg-zinc-900/60 dark:border-zinc-800/80 bg-white border border-[#e2e8f0] p-4 dark:hover:border-violet-500/40 hover:border-violet-400 hover:shadow-sm transition-all duration-200 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl dark:bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/20 bg-violet-50 text-violet-600 border border-violet-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold dark:text-white text-[#0f172a]">
                      Generate Content Idea
                    </h3>
                    <p className="text-[11px] dark:text-zinc-400 text-[#475569]">
                      Angles, Hooks & Formats
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-[#64748b] dark:text-zinc-500 dark:group-hover:text-violet-400 group-hover:text-violet-600 group-hover:translate-x-1 transition-all" />
              </div>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div>
          <h2 className="text-xs font-semibold dark:text-zinc-400 text-[#64748b] uppercase tracking-wider mb-3">
            Overview
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {/* Total Content */}
            <div className="rounded-2xl dark:bg-[#121215]/70 dark:border-zinc-800/80 bg-white border border-[#e2e8f0] p-4 sm:p-5 backdrop-blur-sm shadow-sm">
              <div className="flex items-center justify-between dark:text-zinc-400 text-[#475569] mb-2">
                <span className="text-xs font-medium">Total Content</span>
                <div className="p-1.5 rounded-lg dark:bg-violet-500/10 dark:text-violet-400 bg-violet-50 text-violet-600">
                  <Bookmark className="w-4 h-4" />
                </div>
              </div>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold dark:text-white text-[#0f172a] tracking-tight">
                  {stats?.totalContent ?? 0}
                </div>
              )}
              <p className="text-[11px] dark:text-zinc-500 text-[#64748b] mt-1">
                Across all platforms
              </p>
            </div>

            {/* Drafts */}
            <div className="rounded-2xl dark:bg-[#121215]/70 dark:border-zinc-800/80 bg-white border border-[#e2e8f0] p-4 sm:p-5 backdrop-blur-sm shadow-sm">
              <div className="flex items-center justify-between dark:text-zinc-400 text-[#475569] mb-2">
                <span className="text-xs font-medium">Drafts</span>
                <div className="p-1.5 rounded-lg dark:bg-violet-500/10 dark:text-violet-400 bg-violet-50 text-violet-600">
                  <Clock className="w-4 h-4" />
                </div>
              </div>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold dark:text-white text-[#0f172a] tracking-tight">
                  {stats?.drafts ?? 0}
                </div>
              )}
              <p className="text-[11px] dark:text-zinc-500 text-[#64748b] mt-1">
                In progress & editing
              </p>
            </div>

            {/* Published / Ready */}
            <div className="rounded-2xl dark:bg-[#121215]/70 dark:border-zinc-800/80 bg-white border border-[#e2e8f0] p-4 sm:p-5 backdrop-blur-sm shadow-sm">
              <div className="flex items-center justify-between dark:text-zinc-400 text-[#475569] mb-2">
                <span className="text-xs font-medium">Published</span>
                <div className="p-1.5 rounded-lg dark:bg-violet-500/15 dark:text-violet-400 bg-violet-50 text-violet-700">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
              </div>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold dark:text-white text-[#0f172a] tracking-tight">
                  {stats?.published ?? 0}
                </div>
              )}
              <p className="text-[11px] dark:text-zinc-500 text-[#64748b] mt-1">
                Posted to channels
              </p>
            </div>

            {/* Saved Ideas */}
            <div className="rounded-2xl dark:bg-[#121215]/70 dark:border-zinc-800/80 bg-white border border-[#e2e8f0] p-4 sm:p-5 backdrop-blur-sm shadow-sm">
              <div className="flex items-center justify-between dark:text-zinc-400 text-[#475569] mb-2">
                <span className="text-xs font-medium">Saved Ideas</span>
                <div className="p-1.5 rounded-lg dark:bg-violet-500/10 dark:text-violet-400 bg-violet-50 text-violet-600">
                  <Lightbulb className="w-4 h-4" />
                </div>
              </div>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold dark:text-white text-[#0f172a] tracking-tight">
                  {stats?.savedIdeas ?? 0}
                </div>
              )}
              <p className="text-[11px] dark:text-zinc-500 text-[#64748b] mt-1">
                Concepts to produce
              </p>
            </div>
          </div>
        </div>

        {/* Content DNA Status Banner */}
        <div className="rounded-2xl dark:bg-[#121215]/70 dark:border-zinc-800/80 bg-white border border-[#e2e8f0] p-5 backdrop-blur-sm shadow-xs">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl dark:bg-violet-500/10 dark:text-violet-400 dark:border-violet-500/20 bg-violet-50 text-violet-600 border border-violet-200 flex items-center justify-center shrink-0">
                <Dna className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold dark:text-white text-[#0f172a]">
                    Your Voice Profile
                  </h3>
                  {dna ? (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/25">
                      Active Voice Profile
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-violet-500/10 text-violet-700 dark:text-violet-400 border border-violet-500/20">
                      Not set up yet
                    </span>
                  )}
                </div>
                <p className="text-xs dark:text-zinc-400 text-[#475569] mt-1 max-w-xl">
                  {dna
                    ? `Configured: Tone: "${dna.tone}" • Style: "${dna.vocabulary_style}" • Language: "${dna.language}". All future generations automatically reflect your distinct voice.`
                    : "Paste 5-10 past posts so CreatorFlow can learn your opening style, vocabulary, and pacing."}
                </p>
              </div>
            </div>

            <Link href="/content-dna" className="shrink-0">
              <Button variant={dna ? "outline" : "primary"} size="sm">
                <Dna className="w-3.5 h-3.5 mr-1.5" />
                {dna ? "Edit Voice Profile" : "Set Up Your Voice"}
              </Button>
            </Link>
          </div>
        </div>

        {/* Recent Generations Section */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold dark:text-white text-[#0f172a]">
                Recent Generations
              </h2>
              <p className="text-xs dark:text-zinc-400 text-[#475569]">
                Recently saved posts, reel scripts, and ideas
              </p>
            </div>
            <Link
              href="/library"
              className="text-xs font-medium dark:text-violet-400 dark:hover:text-violet-300 text-violet-700 hover:text-violet-600 flex items-center gap-1 group"
            >
              <span>View all in Library</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="rounded-xl dark:bg-zinc-900/60 dark:border-zinc-800 bg-white border border-[#e2e8f0] p-4 space-y-2"
                >
                  <Skeleton className="h-5 w-1/3" />
                  <Skeleton className="h-4 w-2/3" />
                </div>
              ))}
            </div>
          ) : recentContent.length === 0 ? (
            /* Empty State */
            <div className="rounded-2xl dark:bg-zinc-900/40 dark:border-zinc-800 bg-[#f8fafc] border border-dashed border-[#e2e8f0] p-10 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-2xl dark:bg-zinc-800/80 dark:border-zinc-700 bg-violet-50 border border-violet-200 flex items-center justify-center text-violet-600 mb-3">
                <Sparkles className="w-6 h-6 dark:text-violet-400 text-violet-600" />
              </div>
              <h3 className="text-sm font-semibold dark:text-white text-[#0f172a]">
                No content generated yet
              </h3>
              <p className="text-xs dark:text-zinc-400 text-[#475569] mt-1 max-w-sm">
                Get started by creating your first caption, reel breakdown, or
                carousel idea.
              </p>
              <Link href="/generate" className="mt-4">
                <Button variant="primary" size="sm">
                  <Plus className="w-4 h-4 mr-1.5" />
                  Generate First Piece
                </Button>
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {recentContent.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl dark:bg-[#121215]/70 dark:border-zinc-800/80 bg-white border border-[#e2e8f0] p-4 dark:hover:border-zinc-700 hover:border-[#94a3b8] transition-all duration-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="platform" platform={item.platform}>
                        {item.platform}
                      </Badge>
                      <Badge variant="secondary">{item.content_type}</Badge>
                      <Badge
                        variant={
                          item.status === "published"
                            ? "success"
                            : item.status === "ready"
                              ? "purple"
                              : item.status === "idea"
                                ? "warning"
                                : "outline"
                        }
                      >
                        {item.status}
                      </Badge>
                      <span className="text-[11px] dark:text-zinc-500 text-[#64748b]">
                        {formatDate(item.created_at)}
                      </span>
                    </div>

                    <h4 className="text-sm font-semibold dark:text-white text-[#0f172a] truncate">
                      {item.title}
                    </h4>

                    <p className="text-xs dark:text-zinc-400 text-[#475569] line-clamp-1">
                      {item.hook || item.content}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopyContent(item)}
                      title="Copy content"
                    >
                      {copiedId === item.id ? (
                        <Check className="w-3.5 h-3.5 text-violet-400" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span className="text-xs">
                        {copiedId === item.id ? "Copied" : "Copy"}
                      </span>
                    </Button>

                    <Link href={`/library?id=${item.id}`}>
                      <Button variant="secondary" size="sm">
                        View & Edit
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
