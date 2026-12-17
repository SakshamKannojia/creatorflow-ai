"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Dna, Film, Sliders, Zap } from "lucide-react";
import Card3DTilt from "./Card3DTilt";
import { VoiceWaveVisual, StoryboardVisual } from "./StudioVisuals";
import { SpotlightCard } from "./ScrollMotion";

export default function Bento3DShowcase() {
  const [toneValue, setToneValue] = useState(55);
  const [activeHookIndex, setActiveHookIndex] = useState(0);

  const hookVariations = [
    {
      type: "Honest Opener",
      text: "Most creators don't quit from lack of ideas — they burn out turning notes into scripts.",
      badge: "Direct",
    },
    {
      type: "Curiosity Hook",
      text: "The tiny tweak in your first three seconds that keeps people watching.",
      badge: "Story-Led",
    },
    {
      type: "Real Lesson",
      text: "After filming 100 short videos, here's the simple structure I still use.",
      badge: "Practical",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
      {/* Card 1: Your Voice, Captured — 7 cols */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-7"
      >
        <Card3DTilt intensity={5} glareOpacity={0.04} className="h-full">
          <SpotlightCard className="h-full rounded-2xl border dark:border-[#27272a] border-[#e2e8f0] dark:bg-[#121215] bg-white p-7 flex flex-col justify-between gap-5 card-hover">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center text-white shadow-sm">
                    <Dna className="w-4 h-4" />
                  </div>
                  <h3 className="text-lg font-bold dark:text-zinc-100 text-[#0f172a] tracking-tight">
                    Your Voice, Captured
                  </h3>
                </div>
                <p className="dark:text-zinc-400 text-[#475569] text-xs sm:text-sm max-w-md">
                  Teach CreatorFlow your natural rhythm once so every draft reads
                  like you talking.
                </p>
              </div>
              <span className="shrink-0 text-[11px] font-semibold px-2.5 py-1 rounded-full dark:bg-violet-500/15 dark:text-violet-300 bg-violet-50 text-violet-700 border dark:border-violet-500/30 border-violet-200">
                {toneValue < 40
                  ? "Casual"
                  : toneValue < 75
                    ? "Direct"
                    : "Deep Dive"}
              </span>
            </div>

            <VoiceWaveVisual />

            <div className="p-3.5 rounded-xl dark:bg-[#0e0e11] dark:border-[#27272a] bg-[#fafafc] border border-[#e2e8f0] space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="dark:text-zinc-300 text-[#0f172a] font-medium flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />
                  Speaking Tone
                </span>
                <span className="text-[11px] dark:text-zinc-500 text-slate-400">
                  Drag to preview
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={toneValue}
                onChange={(e) => setToneValue(Number(e.target.value))}
                className="w-full accent-violet-600 dark:accent-violet-500 cursor-pointer h-1.5 dark:bg-[#27272a] bg-[#e2e8f0] rounded-lg appearance-none"
              />
            </div>
          </SpotlightCard>
        </Card3DTilt>
      </motion.div>

      {/* Card 2: Stronger Openings — 5 cols */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        className="lg:col-span-5"
      >
        <Card3DTilt intensity={5} glareOpacity={0.04} className="h-full">
          <SpotlightCard className="h-full rounded-2xl border dark:border-[#27272a] border-[#e2e8f0] dark:bg-[#121215] bg-white p-7 flex flex-col justify-between gap-4 card-hover">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl dark:bg-[#1c1c21] dark:text-violet-400 bg-[#f1f5f9] flex items-center justify-center text-[#475569]">
                  <Zap className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold dark:text-zinc-100 text-[#0f172a] tracking-tight">
                  Stronger Openings
                </h3>
              </div>
              <p className="dark:text-zinc-400 text-[#475569] text-xs sm:text-sm">
                Pick an opening line that fits the story.
              </p>
            </div>

            <div className="space-y-2">
              {hookVariations.map((h, i) => {
                const isActive = activeHookIndex === i;
                return (
                  <button
                    key={i}
                    onClick={() => setActiveHookIndex(i)}
                    className={`w-full p-3 text-left rounded-xl border transition-all cursor-pointer ${
                      isActive
                        ? "dark:bg-violet-950/35 dark:border-violet-700/60 dark:text-zinc-100 bg-violet-50/90 border-violet-300 text-violet-950 shadow-xs"
                        : "dark:bg-[#0e0e11] dark:border-[#27272a] dark:hover:border-[#38383f] bg-[#fafafc] border-[#e2e8f0] hover:border-[#cbd5e1] dark:text-zinc-300 text-[#475569]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wide ${
                          isActive
                            ? "text-violet-700 dark:text-violet-300"
                            : "dark:text-zinc-400 text-[#64748b]"
                        }`}
                      >
                        {h.type}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                          isActive
                            ? "bg-violet-500/15 text-violet-700 dark:text-violet-300 border border-violet-500/30"
                            : "dark:bg-[#18181c] dark:text-zinc-400 bg-[#f1f5f9] text-[#64748b]"
                        }`}
                      >
                        {h.badge}
                      </span>
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${i}-${isActive}`}
                        initial={{ opacity: 0.75 }}
                        animate={{ opacity: 1 }}
                        className={`text-xs font-medium line-clamp-2 ${
                          isActive
                            ? "text-violet-950 dark:text-violet-100"
                            : "dark:text-zinc-200 text-[#0f172a]"
                        }`}
                      >
                        &quot;{h.text}&quot;
                      </motion.div>
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>
          </SpotlightCard>
        </Card3DTilt>
      </motion.div>

      {/* Card 3: Script to Camera — 12 cols */}
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="md:col-span-2 lg:col-span-12"
      >
        <Card3DTilt intensity={4} glareOpacity={0.04} className="h-full">
          <SpotlightCard className="rounded-2xl border dark:border-[#27272a] border-[#e2e8f0] dark:bg-[#121215] bg-white p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center card-hover">
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-violet-600 flex items-center justify-center text-white shadow-sm">
                  <Film className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-bold dark:text-zinc-100 text-[#0f172a] tracking-tight">
                  From Draft to Camera Day
                </h3>
              </div>
              <p className="dark:text-zinc-400 text-[#475569] text-xs sm:text-sm leading-relaxed">
                Every script pairs with simple shot reminders and drops straight
                onto your weekly calendar.
              </p>
            </div>
            <div className="lg:col-span-7">
              <StoryboardVisual />
            </div>
          </SpotlightCard>
        </Card3DTilt>
      </motion.div>
    </div>
  );
}
