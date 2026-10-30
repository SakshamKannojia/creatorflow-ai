"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Wand2,
  Sparkles,
  Copy,
  Check,
  Save,
  RefreshCw,
  Trash2,
  Edit3,
  Dna,
  Video,
  Share2,
  BookmarkCheck,
  ArrowRight,
  Sliders,
  CheckCircle2,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { useAuth } from "@/context/auth-context";
import {
  getUserContentDna,
  saveContent,
  CreatorStats,
} from "@/lib/data/content-store";
import {
  Platform,
  ContentType,
  Tone,
  Language,
  ContentLength,
  CtaType,
  ReelDuration,
  ReelFormat,
  ContentDNA,
  GenerateRequestPayload,
  GenerateResponsePayload,
} from "@/types/database";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/toast";
import { ReelBreakdownView } from "@/components/generator/reel-breakdown-view";
import { RewriteModal } from "@/components/generator/rewrite-modal";

const PLATFORMS: Platform[] = ["Instagram", "YouTube"];

const CONTENT_TYPES: ContentType[] = [
  "Reel Script",
  "Caption",
  "Carousel",
  "YouTube Description",
  "Content Idea",
];

const TONES: Tone[] = [
  "Professional",
  "Casual",
  "Cinematic",
  "Funny",
  "Educational",
  "Gen-Z",
  "Storytelling",
];

const LANGUAGES: Language[] = ["English", "Hinglish", "Hindi"];

const LENGTHS: ContentLength[] = ["Short", "Medium", "Long"];

const CTA_TYPES: CtaType[] = ["None", "Soft", "Direct"];

const REEL_DURATIONS: ReelDuration[] = [
  "15 seconds",
  "30 seconds",
  "60 seconds",
];

const REEL_FORMATS: ReelFormat[] = [
  "Talking Head",
  "Faceless",
  "Cinematic",
  "Tutorial",
  "Storytelling",
];

function GeneratorContent() {
  const searchParams = useSearchParams();
  const { user } = useAuth();

  // Generator Configuration State
  const [topic, setTopic] = useState("");
  const [platform, setPlatform] = useState<Platform>("Instagram");
  const [contentType, setContentType] = useState<ContentType>("Caption");
  const [tone, setTone] = useState<Tone>("Casual");
  const [language, setLanguage] = useState<Language>("English");
  const [targetAudience, setTargetAudience] = useState("");
  const [length, setLength] = useState<ContentLength>("Medium");
  const [cta, setCta] = useState<CtaType>("Soft");
  const [keywords, setKeywords] = useState("");
  const [reelDuration, setReelDuration] = useState<ReelDuration>("30 seconds");
  const [reelFormat, setReelFormat] = useState<ReelFormat>("Talking Head");

  // Content DNA & Automation
  const [dna, setDna] = useState<ContentDNA | null>(null);
  const [useDna, setUseDna] = useState(true);

  // Output & UI State
  const [isGenerating, setIsGenerating] = useState(false);
  const [output, setOutput] = useState<GenerateResponsePayload | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState("");
  const [editedHook, setEditedHook] = useState("");
  const [editedContent, setEditedContent] = useState("");
  const [editedCta, setEditedCta] = useState("");
  const [editedHashtags, setEditedHashtags] = useState<string[]>([]);

  // Action status
  const [copied, setCopied] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [isRewriteOpen, setIsRewriteOpen] = useState(false);

  // Initialize query params
  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (typeParam && CONTENT_TYPES.includes(typeParam as ContentType)) {
      setContentType(typeParam as ContentType);
    }
  }, [searchParams]);

  // Load Content DNA
  useEffect(() => {
    async function loadDna() {
      if (user?.id) {
        const d = await getUserContentDna(user.id);
        setDna(d);
        if (d) {
          // Pre-populate tone & language if DNA is present
          if (d.tone && TONES.includes(d.tone as Tone)) setTone(d.tone as Tone);
          if (d.language && LANGUAGES.includes(d.language as Language))
            setLanguage(d.language as Language);
        }
      }
    }
    loadDna();
  }, [user]);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      toast.warning("Please enter a topic or product", "Topic cannot be empty");
      return;
    }

    setIsGenerating(true);
    setIsSaved(false);
    setIsEditing(false);

    const payload: GenerateRequestPayload = {
      topic: topic.trim(),
      platform,
      contentType,
      tone,
      language,
      targetAudience: targetAudience.trim() || undefined,
      length,
      cta,
      keywords: keywords
        ? keywords
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean)
        : undefined,
      reelDuration: contentType === "Reel Script" ? reelDuration : undefined,
      reelFormat: contentType === "Reel Script" ? reelFormat : undefined,
      useContentDna: useDna && Boolean(dna),
    };

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ payload, dna: useDna ? dna : null }),
      });

      const resData = await response.json();
      if (!response.ok) {
        throw new Error(resData.error || "Generation request failed");
      }

      const generatedData: GenerateResponsePayload = resData.data;
      setOutput(generatedData);
      setEditedTitle(generatedData.title);
      setEditedHook(generatedData.hook);
      setEditedContent(generatedData.mainContent);
      setEditedCta(generatedData.cta);
      setEditedHashtags(generatedData.hashtags || []);

      toast.success(
        "Content generated successfully!",
        `${contentType} for ${platform}`,
      );
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Error generating content";
      toast.error("Generation failed", message);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSaveToLibrary = async (
    saveStatus: "draft" | "ready" | "idea" = "ready",
  ) => {
    if (!output || !user?.id) return;
    setIsSaving(true);
    try {
      await saveContent({
        user_id: user.id,
        title: editedTitle || output.title,
        platform,
        content_type: contentType,
        topic,
        tone,
        language,
        hook: editedHook,
        content: editedContent,
        cta: editedCta,
        hashtags: editedHashtags,
        status: saveStatus,
        is_favorite: false,
        metadata: {
          reel_scenes: output.reelScenes,
          duration: reelDuration,
          format: reelFormat,
          target_audience: targetAudience,
        },
      });

      setIsSaved(true);
      toast.success("Saved to Library", `Marked as ${saveStatus}`);
    } catch (err) {
      toast.error("Failed to save content", "Please try again");
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopy = () => {
    if (!output) return;
    const isReel = contentType === "Reel Script";
    let text = "";

    if (isReel && output.reelScenes) {
      text = `TITLE: ${editedTitle}\nHOOK: ${editedHook}\n\n`;
      text +=
        `SCENES:\n` +
        output.reelScenes
          .map(
            (s) =>
              `SCENE ${s.scene_number}: Visual: ${s.visual}\nVO: ${s.voiceover}\nOverlay: ${s.on_screen_text || ""}`,
          )
          .join("\n\n");
      text += `\n\nCTA: ${editedCta}\n${editedHashtags.join(" ")}`;
    } else {
      text = `${editedHook ? editedHook + "\n\n" : ""}${editedContent}${
        editedCta ? "\n\n" + editedCta : ""
      }${editedHashtags.length ? "\n\n" + editedHashtags.join(" ") : ""}`;
    }

    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApplyRewrite = (newText: string) => {
    setEditedContent(newText);
    if (output) {
      setOutput({ ...output, mainContent: newText });
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Header */}
      <div className="pb-3 border-b dark:border-slate-800/80 border-[#e8dece]">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h1 className="text-2xl font-bold tracking-tight dark:text-white text-[#1c1611] flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-amber-600/20">
                <Wand2 className="w-4 h-4" />
              </div>
              AI Content Generator
            </h1>
            <p className="text-xs dark:text-slate-400 text-[#6b5744] mt-1">
              Create high-retention captions, viral reel blueprints, and post
              concepts tailored to your voice.
            </p>
          </div>

          {dna && (
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl dark:bg-amber-950/30 dark:border-amber-600/30 bg-amber-50 border border-amber-200 text-xs">
              <Dna className="w-4 h-4 dark:text-amber-400 text-amber-600" />
              <span className="dark:text-slate-300 text-[#6b5744] text-[11px]">
                DNA: <strong>{dna.tone}</strong>
              </span>
              <label className="flex items-center gap-1.5 ml-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={useDna}
                  onChange={(e) => setUseDna(e.target.checked)}
                  className="rounded dark:border-slate-700 dark:text-amber-600 dark:focus:ring-amber-500 border-[#d8cdb8] text-amber-600 focus:ring-amber-500/50 w-3.5 h-3.5"
                />
                <span className="text-[11px] dark:text-amber-300 text-amber-700 font-medium">
                  Use Voice
                </span>
              </label>
            </div>
          )}
        </div>
      </div>

      {/* Main Grid: Left Controls / Right Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Generator Form (5 Cols) */}
        <div className="lg:col-span-5 rounded-2xl dark:bg-[#0F172A]/80 dark:border-slate-800 bg-white border border-[#e8dece] p-5 space-y-5 shadow-sm">
          {/* 1. Topic */}
          <div>
            <Textarea
              label="Topic, Product, or Story Idea"
              placeholder="e.g. 5 AI workflows that save creators 15 hours every week..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              rows={3}
              required
            />
          </div>

          {/* 2. Platform Selector */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium dark:text-slate-300 text-[#6b5744]">
              Target Platform
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {PLATFORMS.map((p) => {
                const isSelected = platform === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPlatform(p)}
                    className={`py-2 px-2 rounded-xl text-xs font-medium border text-center transition-all ${
                      isSelected
                        ? "dark:bg-amber-600/20 dark:border-amber-500 dark:text-white bg-amber-100/90 border-amber-500 text-amber-900 font-semibold shadow-sm"
                        : "dark:bg-slate-900/60 dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/40 bg-[#f5efe6] border border-[#e8dece] text-[#6b5744] hover:text-[#1c1611] hover:bg-[#ede5d8]"
                    }`}
                  >
                    {p}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Content Type */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium dark:text-slate-300 text-[#6b5744]">
              Content Type
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
              {CONTENT_TYPES.map((t) => {
                const isSelected = contentType === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setContentType(t)}
                    className={`py-2 px-2 rounded-xl text-xs font-medium border text-center truncate transition-all ${
                      isSelected
                        ? "dark:bg-amber-600/20 dark:border-amber-500 dark:text-white bg-amber-100/90 border-amber-500 text-amber-900 font-semibold shadow-sm"
                        : "dark:bg-slate-900/60 dark:border-slate-800 dark:text-slate-400 dark:hover:text-slate-200 dark:hover:bg-slate-800/40 bg-[#f5efe6] border border-[#e8dece] text-[#6b5744] hover:text-[#1c1611] hover:bg-[#ede5d8]"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reel Specific Options */}
          {contentType === "Reel Script" && (
            <div className="p-3.5 rounded-xl dark:bg-amber-950/20 dark:border-amber-500/20 bg-amber-50/70 border border-amber-200 space-y-3">
              <div className="flex items-center gap-1.5 text-xs font-bold dark:text-amber-400 text-amber-700 uppercase tracking-wider">
                <Video className="w-3.5 h-3.5" />
                <span>Reel Script Blueprint Specs</span>
              </div>

              <div>
                <label className="text-[11px] dark:text-slate-400 text-[#8c6a47] block mb-1">
                  Target Duration
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {REEL_DURATIONS.map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setReelDuration(d)}
                      className={`py-1.5 text-[11px] rounded-lg border font-medium ${
                        reelDuration === d
                          ? "dark:bg-amber-600/30 dark:border-amber-500 dark:text-white bg-amber-200/90 border-amber-600 text-amber-950 font-semibold"
                          : "dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 bg-white border border-[#d8cdb8] text-[#6b5744] hover:text-[#1c1611]"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] dark:text-slate-400 text-[#8c6a47] block mb-1">
                  Production Format
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {REEL_FORMATS.map((f) => (
                    <button
                      key={f}
                      type="button"
                      onClick={() => setReelFormat(f)}
                      className={`py-1.5 text-[11px] rounded-lg border font-medium truncate ${
                        reelFormat === f
                          ? "dark:bg-amber-600/30 dark:border-amber-500 dark:text-white bg-amber-200/90 border-amber-600 text-amber-950 font-semibold"
                          : "dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 bg-white border border-[#d8cdb8] text-[#6b5744] hover:text-[#1c1611]"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 4. Tone & Language */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium dark:text-slate-300 text-[#6b5744]">
                Tone
              </label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value as Tone)}
                className="w-full rounded-xl dark:bg-slate-900/80 dark:border-slate-800 dark:text-slate-100 bg-white border border-[#d8cdb8] text-[#1c1611] px-3 py-2 text-xs focus:outline-none focus:border-amber-600 transition-colors"
              >
                {TONES.map((t) => (
                  <option
                    key={t}
                    value={t}
                    className="dark:bg-slate-900 bg-white text-[#1c1611] dark:text-white"
                  >
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium dark:text-slate-300 text-[#6b5744]">
                Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as Language)}
                className="w-full rounded-xl dark:bg-slate-900/80 dark:border-slate-800 dark:text-slate-100 bg-white border border-[#d8cdb8] text-[#1c1611] px-3 py-2 text-xs focus:outline-none focus:border-amber-600 transition-colors"
              >
                {LANGUAGES.map((l) => (
                  <option
                    key={l}
                    value={l}
                    className="dark:bg-slate-900 bg-white text-[#1c1611] dark:text-white"
                  >
                    {l}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 5. Length & CTA */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="block text-xs font-medium dark:text-slate-300 text-[#6b5744]">
                Length
              </label>
              <div className="grid grid-cols-3 gap-1">
                {LENGTHS.map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => setLength(len)}
                    className={`py-1.5 text-xs rounded-lg border font-medium ${
                      length === len
                        ? "dark:bg-amber-600/30 dark:border-amber-500 dark:text-white bg-amber-200/90 border-amber-600 text-amber-950 font-semibold"
                        : "dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 bg-[#f5efe6] border border-[#e8dece] text-[#6b5744] hover:text-[#1c1611]"
                    }`}
                  >
                    {len}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium dark:text-slate-300 text-[#6b5744]">
                CTA Preference
              </label>
              <div className="grid grid-cols-3 gap-1">
                {CTA_TYPES.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCta(c)}
                    className={`py-1.5 text-xs rounded-lg border font-medium ${
                      cta === c
                        ? "dark:bg-amber-600/30 dark:border-amber-500 dark:text-white bg-amber-200/90 border-amber-600 text-amber-950 font-semibold"
                        : "dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 bg-[#f5efe6] border border-[#e8dece] text-[#6b5744] hover:text-[#1c1611]"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 6. Target Audience & Keywords */}
          <div className="space-y-3">
            <Input
              label="Target Audience (Optional)"
              placeholder="e.g. Solopreneurs, Devs, Fitness Enthusiasts"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
            />

            <Input
              label="Keywords (Optional, comma-separated)"
              placeholder="e.g. AI tools, productivity, time management"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
            />
          </div>

          {/* Generate Button */}
          <Button
            type="button"
            variant="primary"
            size="lg"
            className="w-full mt-2"
            isLoading={isGenerating}
            onClick={handleGenerate}
          >
            <Sparkles className="w-4 h-4 mr-2" />
            {isGenerating ? "Synthesizing content..." : "Generate Content"}
          </Button>
        </div>

        {/* Right Column: AI Output & Editing (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          {!output && !isGenerating && (
            /* Empty State */
            <div className="rounded-2xl dark:bg-[#0F172A]/50 dark:border-slate-800 bg-[#fbf9f6] border border-dashed border-[#e8dece] p-12 text-center flex flex-col items-center justify-center min-h-[460px]">
              <div className="w-14 h-14 rounded-2xl dark:bg-amber-950/60 dark:border-amber-500/30 bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-600 dark:text-amber-400 mb-3 shadow-lg shadow-amber-600/10">
                <Sparkles className="w-7 h-7" />
              </div>
              <h3 className="text-base font-semibold dark:text-white text-[#1c1611]">
                Content Engine Ready
              </h3>
              <p className="text-xs dark:text-slate-400 text-[#6b5744] mt-1.5 max-w-sm">
                Enter your topic, select your platform, and CreatorFlow will
                generate an optimized hook, body, and CTA.
              </p>
            </div>
          )}

          {isGenerating && (
            /* Shimmer Loading State */
            <div className="rounded-2xl dark:bg-[#0F172A] dark:border-slate-800 bg-white border border-[#e8dece] p-6 space-y-5 animate-pulse min-h-[460px] shadow-sm">
              <div className="flex items-center justify-between pb-3 border-b dark:border-slate-800 border-[#f0ebe2]">
                <div className="h-6 dark:bg-slate-800 bg-[#e8dece] rounded-md w-1/3" />
                <div className="h-6 dark:bg-slate-800 bg-[#e8dece] rounded-full w-24" />
              </div>
              <div className="h-16 dark:bg-amber-950/30 dark:border-amber-500/20 bg-amber-50 border border-amber-200 rounded-xl" />
              <div className="space-y-3">
                <div className="h-4 dark:bg-slate-800 bg-[#e8dece] rounded w-full" />
                <div className="h-4 dark:bg-slate-800 bg-[#e8dece] rounded w-5/6" />
                <div className="h-4 dark:bg-slate-800 bg-[#e8dece] rounded w-4/6" />
                <div className="h-4 dark:bg-slate-800 bg-[#e8dece] rounded w-full" />
              </div>
              <div className="h-12 dark:bg-slate-800/60 bg-[#e8dece] rounded-xl" />
            </div>
          )}

          {output && !isGenerating && (
            /* Result Card */
            <div className="rounded-2xl dark:bg-[#0F172A] dark:border-slate-800 bg-white border border-[#e8dece] p-6 space-y-6 shadow-md">
              {/* Output Actions Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b dark:border-slate-800 border-[#f0ebe2]">
                <div className="flex items-center gap-2">
                  <Badge variant="platform" platform={platform}>
                    {platform}
                  </Badge>
                  <Badge variant="secondary">{contentType}</Badge>
                  {isSaved && (
                    <span className="flex items-center gap-1 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Saved
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  {/* Copy Button */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleCopy}
                    title="Copy full content"
                  >
                    {copied ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span className="text-xs">
                      {copied ? "Copied" : "Copy"}
                    </span>
                  </Button>

                  {/* Inline Edit Toggle */}
                  <Button
                    variant={isEditing ? "subtle" : "ghost"}
                    size="sm"
                    onClick={() => setIsEditing(!isEditing)}
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span className="text-xs">
                      {isEditing ? "Done" : "Edit"}
                    </span>
                  </Button>

                  {/* AI Rewrite Button */}
                  <Button
                    variant="subtle"
                    size="sm"
                    onClick={() => setIsRewriteOpen(true)}
                  >
                    <Wand2 className="w-3.5 h-3.5 mr-1" />
                    <span className="text-xs">Rewrite</span>
                  </Button>

                  {/* Regenerate */}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleGenerate}
                    title="Regenerate"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </Button>

                  {/* Save to Library */}
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleSaveToLibrary("ready")}
                    isLoading={isSaving}
                  >
                    <Save className="w-3.5 h-3.5 mr-1" />
                    Save
                  </Button>
                </div>
              </div>

              {/* Title */}
              {isEditing ? (
                <Input
                  label="Title"
                  value={editedTitle}
                  onChange={(e) => setEditedTitle(e.target.value)}
                />
              ) : (
                <h2 className="text-lg font-bold dark:text-white text-[#1c1611] tracking-tight">
                  {editedTitle}
                </h2>
              )}

              {/* Content Body Based on Type */}
              {contentType === "Reel Script" ? (
                <ReelBreakdownView
                  hook={editedHook}
                  reelScenes={output.reelScenes}
                  voiceover={output.voiceover}
                  onScreenText={output.onScreenText}
                  bRollSuggestions={output.bRollSuggestions}
                  cta={editedCta}
                />
              ) : (
                /* Standard Post / Caption / Carousel View */
                <div className="space-y-4">
                  {/* Hook */}
                  <div className="rounded-xl dark:bg-gradient-to-r dark:from-amber-950/40 dark:to-slate-900 dark:border-amber-500/30 bg-amber-50/90 border border-amber-200 p-4">
                    <span className="text-[10px] font-bold dark:text-amber-400 text-amber-700 uppercase tracking-wider block mb-1">
                      Hook (Scroll Stopper)
                    </span>
                    {isEditing ? (
                      <textarea
                        value={editedHook}
                        onChange={(e) => setEditedHook(e.target.value)}
                        className="w-full dark:bg-slate-900 dark:border-amber-500/50 dark:text-white bg-white border border-[#d8cdb8] text-[#1c1611] rounded-lg p-2 text-xs focus:outline-none focus:border-amber-600"
                        rows={2}
                      />
                    ) : (
                      <p className="text-xs sm:text-sm font-semibold dark:text-white text-[#1c1611] leading-relaxed">
                        &ldquo;{editedHook}&rdquo;
                      </p>
                    )}
                  </div>

                  {/* Main Body */}
                  <div className="rounded-xl dark:bg-slate-900/60 dark:border-slate-800 dark:text-slate-200 bg-[#faf8f5] border border-[#e8dece] text-[#1c1611] p-4">
                    <span className="text-[10px] font-bold dark:text-slate-400 text-[#8c6a47] uppercase tracking-wider block mb-2">
                      Main Content
                    </span>
                    {isEditing ? (
                      <textarea
                        value={editedContent}
                        onChange={(e) => setEditedContent(e.target.value)}
                        className="w-full dark:bg-slate-900 dark:border-slate-700 dark:text-slate-100 bg-white border border-[#d8cdb8] text-[#1c1611] rounded-lg p-3 text-xs focus:outline-none focus:border-amber-600"
                        rows={8}
                      />
                    ) : (
                      <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-sans">
                        {editedContent}
                      </div>
                    )}
                  </div>

                  {/* CTA */}
                  {editedCta && (
                    <div className="rounded-xl dark:bg-slate-900/60 dark:border-slate-800 bg-[#faf8f5] border border-[#e8dece] p-3.5">
                      <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-wider block mb-1">
                        Call to Action (CTA)
                      </span>
                      {isEditing ? (
                        <input
                          value={editedCta}
                          onChange={(e) => setEditedCta(e.target.value)}
                          className="w-full dark:bg-slate-900 dark:border-slate-700 dark:text-white bg-white border border-[#d8cdb8] text-[#1c1611] rounded-lg p-2 text-xs focus:outline-none focus:border-amber-600"
                        />
                      ) : (
                        <p className="text-xs sm:text-sm dark:text-slate-200 text-[#1c1611] font-medium">
                          {editedCta}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Hashtags */}
                  {editedHashtags.length > 0 && (
                    <div className="pt-2 flex flex-wrap items-center gap-1.5">
                      <span className="text-[10px] font-bold dark:text-slate-500 text-[#8c6a47] uppercase tracking-wider mr-1">
                        Tags:
                      </span>
                      {editedHashtags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-0.5 rounded-md dark:bg-slate-800 dark:border-slate-700 dark:text-amber-300 bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Bottom Save Actions Drawer */}
              <div className="pt-4 border-t dark:border-slate-800/80 border-[#e8dece] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs dark:text-slate-400 text-[#6b5744]">
                  Ready to store or plan for publishing?
                </span>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleSaveToLibrary("draft")}
                  >
                    Save as Draft
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleSaveToLibrary("ready")}
                    isLoading={isSaving}
                  >
                    <Save className="w-3.5 h-3.5 mr-1" />
                    Save to Library
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Rewrite Modal */}
      {output && (
        <RewriteModal
          isOpen={isRewriteOpen}
          onClose={() => setIsRewriteOpen(false)}
          originalContent={editedContent || output.mainContent}
          platform={platform}
          onApply={handleApplyRewrite}
        />
      )}
    </div>
  );
}

export default function GeneratePage() {
  return (
    <AppLayout>
      <Suspense
        fallback={
          <div className="p-8 text-center text-slate-400">
            Loading Generator...
          </div>
        }
      >
        <GeneratorContent />
      </Suspense>
    </AppLayout>
  );
}
