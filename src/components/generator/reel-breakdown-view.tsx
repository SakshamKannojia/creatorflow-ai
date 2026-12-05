"use client";

import React from "react";
import { Video, Film, Eye, Type, Clapperboard, Sparkles } from "lucide-react";
import { ReelScene } from "@/types/database";

interface ReelBreakdownViewProps {
  hook: string;
  reelScenes?: ReelScene[];
  voiceover?: string;
  onScreenText?: string;
  bRollSuggestions?: string[];
  cta: string;
}

export function ReelBreakdownView({
  hook,
  reelScenes,
  voiceover,
  onScreenText,
  bRollSuggestions,
  cta,
}: ReelBreakdownViewProps) {
  return (
    <div className="space-y-6">
      {/* 1. HOOK SECTION */}
      <div className="rounded-xl dark:bg-violet-950/25 bg-violet-500/10 border border-violet-500/30 p-4">
        <div className="flex items-center gap-2 dark:text-violet-400 text-violet-700 text-xs font-bold uppercase tracking-wider mb-1.5">
          <Sparkles className="w-4 h-4" />
          <span>3-Second Stopping Hook (First 0–3s)</span>
        </div>
        <p className="text-sm font-semibold dark:text-white text-[#0f172a] leading-relaxed">
          &ldquo;{hook}&rdquo;
        </p>
      </div>

      {/* 2. SCENE BY SCENE BREAKDOWN */}
      {reelScenes && reelScenes.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold dark:text-zinc-300 text-[#0f172a] uppercase tracking-wider">
            <Clapperboard className="w-4 h-4 dark:text-violet-400 text-violet-600" />
            <span>Scene Breakdown & Camera Actions</span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {reelScenes.map((scene, idx) => (
              <div
                key={idx}
                className="rounded-xl dark:bg-zinc-900/80 bg-[#f8fafc] border dark:border-zinc-800 border-[#e2e8f0] p-4 hover:border-violet-500/40 transition-colors"
              >
                <div className="flex items-center justify-between pb-2 mb-2 border-b dark:border-zinc-800/80 border-[#e2e8f0]">
                  <span className="text-xs font-bold dark:text-violet-400 text-violet-700">
                    SCENE {scene.scene_number || idx + 1}
                  </span>
                  {scene.b_roll && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700 bg-white text-[#475569] border border-[#e2e8f0]">
                      B-Roll: {scene.b_roll}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  {/* Visual */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-medium dark:text-zinc-400 text-[#64748b] flex items-center gap-1.5">
                      <Eye className="w-3.5 h-3.5" />
                      Visual / Action
                    </span>
                    <p className="dark:text-zinc-200 text-[#0f172a]">
                      {scene.visual}
                    </p>
                  </div>

                  {/* Voiceover */}
                  <div className="space-y-1">
                    <span className="text-[11px] font-medium dark:text-zinc-400 text-[#64748b] flex items-center gap-1.5">
                      <Film className="w-3.5 h-3.5" />
                      Voiceover Script
                    </span>
                    <p className="dark:text-violet-200 text-violet-900 font-medium italic">
                      &ldquo;{scene.voiceover}&rdquo;
                    </p>
                  </div>
                </div>

                {scene.on_screen_text && (
                  <div className="mt-2.5 pt-2 border-t dark:border-zinc-800/60 border-[#e2e8f0] flex items-center gap-2 text-xs dark:text-violet-300/90 text-violet-800">
                    <Type className="w-3.5 h-3.5 shrink-0 text-violet-500 dark:text-violet-400" />
                    <span>
                      On-Screen Graphic: <strong>{scene.on_screen_text}</strong>
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. CONTINUOUS VOICEOVER (TELEPROMPTER) */}
      {voiceover && (
        <div className="rounded-xl dark:bg-zinc-900/60 bg-[#f8fafc] border dark:border-zinc-800 border-[#e2e8f0] p-4">
          <span className="text-xs font-bold dark:text-zinc-300 text-[#0f172a] uppercase tracking-wider block mb-1.5 flex items-center gap-1.5">
            <Video className="w-4 h-4 text-violet-500 dark:text-violet-400" />
            Teleprompter Voiceover
          </span>
          <p className="text-xs sm:text-sm dark:text-zinc-200 text-[#0f172a] leading-relaxed whitespace-pre-wrap">
            {voiceover}
          </p>
        </div>
      )}

      {/* 4. B-ROLL SUGGESTIONS */}
      {bRollSuggestions && bRollSuggestions.length > 0 && (
        <div className="rounded-xl dark:bg-zinc-900/60 bg-[#f8fafc] border dark:border-zinc-800 border-[#e2e8f0] p-4">
          <span className="text-xs font-bold dark:text-zinc-300 text-[#0f172a] uppercase tracking-wider block mb-2">
            Recommended B-Roll Shots
          </span>
          <ul className="space-y-1.5">
            {bRollSuggestions.map((shot, idx) => (
              <li
                key={idx}
                className="text-xs dark:text-zinc-300 text-[#0f172a] flex items-center gap-2"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-violet-500 shrink-0" />
                <span>{shot}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 5. CTA */}
      <div className="rounded-xl dark:bg-zinc-900/80 bg-[#f8fafc] border dark:border-zinc-800 border-[#e2e8f0] p-4">
        <span className="text-xs font-bold text-violet-600 dark:text-violet-400 uppercase tracking-wider block mb-1">
          Final Call to Action (CTA)
        </span>
        <p className="text-xs sm:text-sm dark:text-zinc-200 text-[#0f172a] font-medium">
          {cta}
        </p>
      </div>
    </div>
  );
}
