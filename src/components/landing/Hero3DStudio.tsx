"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  Video,
  Feather,
  Film,
  CheckCircle2,
  ChevronRight,
  SlidersHorizontal,
  Wand2,
} from "lucide-react";
import Card3DTilt from "./Card3DTilt";

export default function Hero3DStudio() {
  const studioRef = useRef<HTMLDivElement>(null);
  const [activeTab, setActiveTab] = useState<"script" | "blueprint">("script");
  const [activeFormat, setActiveFormat] = useState<
    "reels" | "yt_shorts" | "yt_longform"
  >("reels");
  const [hookTension, setHookTension] = useState(86);
  const [toneAssertiveness, setToneAssertiveness] = useState(78);

  const { scrollYProgress } = useScroll({
    target: studioRef,
    offset: ["start end", "center center"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 22,
  });

  const rotateX = useTransform(smoothScroll, [0, 1], [11, 0]);
  const scale = useTransform(smoothScroll, [0, 1], [0.94, 1]);
  const y = useTransform(smoothScroll, [0, 1], [32, 0]);

  return (
    <motion.div
      ref={studioRef}
      initial={{ opacity: 0, y: 28, filter: "blur(6px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        perspective: 1200,
      }}
      className="relative w-full max-w-5xl mx-auto mt-10 lg:mt-14 px-4 select-none"
    >
      {/* Ambient matte-obsidian orange halo behind studio frame */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-x-10 -top-6 bottom-6 dark:bg-violet-500/10 bg-violet-500/5 blur-[90px] rounded-full -z-10"
      />

      <motion.div style={{ rotateX, scale, y, transformStyle: "preserve-3d" }}>
        <Card3DTilt
          intensity={4}
          glareOpacity={0.05}
          scale={1.005}
          className="w-full"
        >
          <div className="relative rounded-2xl border dark:border-[#27272a] border-[#e2e8f0] dark:bg-[#121215] bg-white shadow-[0_20px_60px_-20px_rgba(92,61,34,0.12)] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)] overflow-hidden">
            {/* TITLEBAR */}
            <div className="h-12 border-b dark:border-[#27272a] border-[#f1f5f9] dark:bg-[#0e0e11] bg-[#fafafc] px-4 sm:px-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5 pr-3 border-r dark:border-[#27272a] border-[#e2e8f0]">
                  <span className="w-2.5 h-2.5 rounded-full dark:bg-[#2e2e33] bg-[#e2e8f0]" />
                  <span className="w-2.5 h-2.5 rounded-full dark:bg-[#3f3f46] bg-[#cbd5e1]" />
                  <span className="w-2.5 h-2.5 rounded-full dark:bg-[#52525b] bg-[#94a3b8]" />
                </div>
                <div className="flex items-center gap-1.5 dark:bg-[#17171b] bg-white px-2.5 py-1 rounded-md border dark:border-[#2e2e33] border-[#e2e8f0] text-xs dark:text-zinc-300 text-[#475569] shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
                  <span className="dark:text-zinc-100 text-[#0f172a] font-semibold">
                    Script Desk
                  </span>
                  <span className="dark:text-zinc-400 text-[#64748b] font-mono text-[10px]">
                    Draft
                  </span>
                </div>
              </div>

              {/* Mode tabs with smooth sliding highlight */}
              <div className="flex items-center gap-0.5 dark:bg-[#18181c] bg-[#f1f5f9] p-0.5 rounded-lg">
                {(
                  [
                    { id: "script", label: "Script Draft" },
                    { id: "blueprint", label: "Shot Notes" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative px-3 py-1 rounded-md text-xs font-medium transition-colors ${activeTab === tab.id
                      ? "dark:text-violet-300 text-[#0f172a]"
                      : "dark:text-zinc-400 dark:hover:text-zinc-200 text-[#475569] hover:text-[#0f172a]"
                      }`}
                  >
                    {activeTab === tab.id && (
                      <motion.span
                        layoutId="studioMainTabPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-md dark:bg-[#0e0e11] bg-white shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                ))}
              </div>

              <div className="hidden md:flex items-center gap-2 text-xs dark:text-zinc-400 text-[#64748b]">
                <span className="px-2.5 py-1 rounded-full dark:bg-violet-950/50 dark:border-violet-800/40 dark:text-violet-300 bg-[#f5f0e8] border border-[#cbd5e1] text-[#475569] text-[11px] font-medium">
                  Your Voice Profile
                </span>
                <span className="dark:text-violet-400 text-violet-700 font-medium text-[11px]">
                  Ready to film
                </span>
              </div>
            </div>

            {/* MAIN GRID */}
            <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[420px]">
              {/* LEFT: Script / Shot Notes Slide */}
              <div className="lg:col-span-7 p-5 sm:p-6 border-b lg:border-b-0 lg:border-r dark:border-[#27272a] border-[#f1f5f9] dark:bg-[#121215] bg-white flex flex-col justify-between space-y-5 overflow-hidden">
                <AnimatePresence mode="wait">
                  {activeTab === "script" ? (
                    <motion.div
                      key="script-slide"
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 18 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider dark:text-zinc-400 text-[#64748b] flex items-center gap-1.5">
                          <Feather className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />
                          Natural Spoken Script
                        </span>
                        <span className="text-[11px] dark:bg-[#1c1c21] dark:border-[#2e2e33] dark:text-zinc-300 bg-[#f1f5f9] border border-[#e2e8f0] text-[#475569] px-2.5 py-0.5 rounded-full font-medium">
                          3-Part Flow
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {/* Hook — focal card */}
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.25, delay: 0.04 }}
                          className="p-4 rounded-xl border dark:border-violet-500/30 border-slate-800/15 dark:bg-[#18181d] bg-[#0f172a] shadow-xs transition-colors"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[11px] font-bold text-violet-300 uppercase tracking-wide">
                              Opening Line (0–3s)
                            </span>
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full dark:bg-violet-500/15 dark:text-violet-300 bg-violet-500/20 text-violet-200 font-medium border dark:border-violet-500/30 border-violet-400/30">
                              Matches your cadence
                            </span>
                          </div>
                          <p className="text-sm dark:text-zinc-100 text-[#f8fafc] font-medium leading-relaxed">
                            &quot;Stop writing video scripts like school essays.
                            When you write for reading instead of talking, people
                            scroll right past the first three seconds.&quot;
                          </p>
                          <div className="text-[11px] dark:text-zinc-400 text-[#94a3b8] mt-2">
                            Delivery: Look right into the lens · Casual pace
                          </div>
                        </motion.div>

                        {/* Main story */}
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.25, delay: 0.1 }}
                          className="p-4 rounded-xl border dark:border-[#27272a] dark:bg-[#17171b] dark:hover:bg-[#1e1e24] border-[#e2e8f0] bg-[#fafafc] hover:bg-[#f1f5f9] transition-colors"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[11px] font-bold dark:text-zinc-300 text-[#475569] uppercase tracking-wide">
                              The Real Point
                            </span>
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full dark:bg-[#27272a] dark:text-zinc-300 dark:border-[#323238] bg-[#f1f5f9] text-[#475569] font-medium border border-[#e2e8f0]">
                              Conversational
                            </span>
                          </div>
                          <p className="text-sm dark:text-zinc-200 text-[#0f172a] leading-relaxed">
                            &quot;Start with the moment that annoyed you or fixed
                            a real problem today. People keep watching when it
                            feels like you&apos;re talking directly to them.&quot;
                          </p>
                          <div className="text-[11px] dark:text-zinc-400 text-[#64748b] mt-2">
                            Cutaway: Quick clip of your desk notes or screen
                          </div>
                        </motion.div>

                        {/* Closing */}
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          whileHover={{ x: 4 }}
                          transition={{ duration: 0.25, delay: 0.16 }}
                          className="p-4 rounded-xl border dark:border-[#27272a] dark:bg-[#17171b] dark:hover:bg-[#1e1e24] border-[#e2e8f0] bg-[#fafafc] hover:bg-[#f1f5f9] transition-colors"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[11px] font-bold dark:text-zinc-300 text-[#475569] uppercase tracking-wide">
                              Clean Ending
                            </span>
                            <span className="text-[11px] px-2.5 py-0.5 rounded-full dark:bg-[#27272a] dark:text-zinc-300 dark:border-[#323238] bg-[#f1f5f9] text-[#475569] font-medium border border-[#e2e8f0]">
                              Natural CTA
                            </span>
                          </div>
                          <p className="text-sm dark:text-zinc-200 text-[#0f172a] leading-relaxed">
                            &quot;Write down the version you&apos;d actually say
                            to a friend, hit record once, and move on with your
                            day.&quot;
                          </p>
                        </motion.div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="blueprint-slide"
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -18 }}
                      transition={{ duration: 0.24, ease: "easeOut" }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold uppercase tracking-wider dark:text-zinc-400 text-[#64748b] flex items-center gap-1.5">
                          <Film className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />
                          Simple Filming Checklist
                        </span>
                        <span className="text-xs font-medium dark:text-zinc-400 text-[#64748b]">
                          3 Quick Clips
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {[
                          {
                            num: "01",
                            label: "Intro",
                            title: "Talk to Camera",
                            desc: "Eye-level framing, natural window light, relaxed posture.",
                            note: "Tight crop",
                            color: "dark:text-violet-400 text-violet-800",
                          },
                          {
                            num: "02",
                            label: "Story",
                            title: "Desk & Screen Clip",
                            desc: "Short 4-second cutaway showing what you are walking through.",
                            note: "B-Roll clip",
                            color: "dark:text-zinc-300 text-[#475569]",
                          },
                          {
                            num: "03",
                            label: "Outro",
                            title: "On-Screen Summary",
                            desc: "Clean 3-word takeaway caption while finishing your thought.",
                            note: "Wrap text",
                            color: "dark:text-violet-400 text-violet-700",
                          },
                        ].map((s, idx) => (
                          <motion.div
                            key={s.num}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22, delay: idx * 0.06 }}
                            className="p-3.5 rounded-xl dark:bg-[#17171b] dark:border-[#27272a] bg-[#fafafc] border border-[#e2e8f0] space-y-1.5"
                          >
                            <div className="text-[10px] font-semibold dark:text-zinc-400 text-[#64748b] uppercase tracking-wider">
                              Clip #{s.num} · {s.label}
                            </div>
                            <div className="text-xs font-bold dark:text-zinc-100 text-[#0f172a]">
                              {s.title}
                            </div>
                            <div className="text-[11px] dark:text-zinc-400 text-[#475569]">
                              {s.desc}
                            </div>
                            <div className={`text-[10px] font-semibold ${s.color}`}>
                              {s.note}
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      <div className="p-4 rounded-xl dark:bg-[#17171b] dark:border-[#27272a] bg-[#fafafc] border border-[#e2e8f0] space-y-2.5">
                        <div className="flex items-center justify-between text-xs">
                          <span className="dark:text-zinc-200 text-[#0f172a] font-semibold">
                            Pacing Mix
                          </span>
                          <span className="dark:text-violet-400 text-violet-700 font-semibold">
                            Balanced for easy editing
                          </span>
                        </div>
                        <div className="w-full dark:bg-[#27272a] bg-[#e2e8f0] h-1.5 rounded-full overflow-hidden flex">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "35%" }}
                            transition={{ duration: 0.45, ease: "easeOut" }}
                            className="bg-violet-500 h-full"
                          />
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "40%" }}
                            transition={{
                              duration: 0.45,
                              delay: 0.08,
                              ease: "easeOut",
                            }}
                            className="bg-violet-600 h-full"
                          />
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "25%" }}
                            transition={{
                              duration: 0.45,
                              delay: 0.16,
                              ease: "easeOut",
                            }}
                            className="bg-violet-800 h-full"
                          />
                        </div>
                        <div className="flex justify-between text-[11px] dark:text-zinc-400 text-[#64748b] font-medium">
                          <span>Camera (35%)</span>
                          <span>Cutaways (40%)</span>
                          <span>Text Cues (25%)</span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Status bar */}
                <div className="pt-3 border-t dark:border-[#27272a] border-[#f1f5f9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2 dark:text-zinc-400 text-[#64748b]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />
                    <span>Written in your natural tone &amp; vocabulary</span>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] font-medium dark:text-zinc-300 text-[#475569]">
                    <span className="font-bold dark:text-zinc-100 text-[#0f172a]">
                      64 Words
                    </span>
                    <span className="dark:text-zinc-600 text-[#cbd5e1]">·</span>
                    <span className="font-semibold text-violet-600 dark:text-violet-400">
                      ~25s read time
                    </span>
                  </div>
                </div>
              </div>

              {/* RIGHT: Format Switcher & Human Controls */}
              <div className="lg:col-span-5 p-5 sm:p-6 dark:bg-[#0e0e11] bg-[#fafafc] flex flex-col justify-between space-y-5">
                {/* Format preview */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider dark:text-zinc-400 text-[#64748b] flex items-center gap-1.5">
                      <Wand2 className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />
                      Format Preview
                    </span>
                    <div className="flex items-center gap-0.5 dark:bg-[#121215] bg-white p-0.5 rounded-lg border dark:border-[#27272a] border-[#e2e8f0] shadow-xs">
                      {(
                        [
                          { id: "reels", label: "IG Reels" },
                          { id: "yt_shorts", label: "Shorts" },
                          { id: "yt_longform", label: "YouTube" },
                        ] as const
                      ).map((f) => (
                        <button
                          key={f.id}
                          onClick={() => setActiveFormat(f.id)}
                          className={`relative px-2 py-1 text-[11px] font-medium rounded-md transition-colors ${activeFormat === f.id
                            ? "text-white"
                            : "dark:text-zinc-400 dark:hover:text-zinc-200 text-[#475569] hover:text-[#0f172a]"
                            }`}
                        >
                          {activeFormat === f.id && (
                            <motion.span
                              layoutId="studioFormatPill"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 32,
                              }}
                              className="absolute inset-0 rounded-md bg-violet-600 dark:bg-violet-600 shadow-xs"
                            />
                          )}
                          <span className="relative z-10">{f.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="relative aspect-video rounded-xl dark:bg-[#121215] bg-white border dark:border-[#27272a] border-[#e2e8f0] overflow-hidden flex items-center justify-center p-4">
                    <div className="absolute top-2.5 left-3 text-[10px] font-medium dark:text-violet-300 text-violet-800 flex items-center gap-1 dark:bg-violet-950/50 bg-violet-50 px-2.5 py-0.5 rounded-full border dark:border-violet-800/40 border-violet-200/70">
                      Shot framing
                    </div>
                    <div className="absolute top-2.5 right-3 text-[10px] font-medium dark:text-violet-300 text-[#4a2e10] dark:bg-[#1c1c21] bg-[#f5f0e8] px-2.5 py-0.5 rounded-full border dark:border-[#2e2e33] border-[#cbd5e1]">
                      9:16 &amp; 16:9 Ready
                    </div>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeFormat}
                        initial={{ opacity: 0, x: 16, scale: 0.98 }}
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        exit={{ opacity: 0, x: -16, scale: 0.98 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="text-center w-full z-10 px-2 pt-2"
                      >
                        {activeFormat === "reels" && (
                          <div className="space-y-1.5">
                            <div className="w-10 h-10 mx-auto rounded-xl bg-violet-600 flex items-center justify-center text-white shadow-xs">
                              <Video className="w-5 h-5" />
                            </div>
                            <div className="text-xs font-bold dark:text-zinc-100 text-[#0f172a]">
                              Instagram Reel (9:16)
                            </div>
                            <div className="text-[11px] dark:text-zinc-400 text-[#64748b] line-clamp-1">
                              Quick opening line · Natural voiceover · Easy cutaways
                            </div>
                          </div>
                        )}
                        {activeFormat === "yt_shorts" && (
                          <div className="space-y-1.5">
                            <div className="w-10 h-10 mx-auto rounded-xl bg-violet-600 flex items-center justify-center text-white shadow-xs">
                              <Video className="w-5 h-5" />
                            </div>
                            <div className="text-xs font-bold dark:text-zinc-100 text-[#0f172a]">
                              YouTube Short (Under 60s)
                            </div>
                            <div className="text-[11px] dark:text-zinc-400 text-[#64748b] line-clamp-1">
                              Clear opening point · Steady pacing · Clean wrap-up
                            </div>
                          </div>
                        )}
                        {activeFormat === "yt_longform" && (
                          <div className="space-y-1.5">
                            <div className="w-10 h-10 mx-auto rounded-xl dark:bg-[#1c1c21] bg-[#f5f0e8] flex items-center justify-center text-violet-600 dark:text-violet-400 border dark:border-[#2e2e33] border-[#e2e8f0]">
                              <Film className="w-5 h-5" />
                            </div>
                            <div className="text-xs font-bold dark:text-zinc-100 text-[#0f172a]">
                              YouTube Video Outline (16:9)
                            </div>
                            <div className="text-[11px] dark:text-zinc-400 text-[#64748b] line-clamp-1">
                              Intro · Chapter talking points · B-roll reminders
                            </div>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>

                    <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[10px] dark:text-zinc-400 text-[#64748b]">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-violet-500 dark:text-violet-400" />{" "}
                        Natural pacing
                      </span>
                      <span>Voice match: Your own style</span>
                    </div>
                  </div>
                </div>

                {/* Human Tone Sliders */}
                <div className="p-4 rounded-xl dark:bg-[#121215] bg-white border dark:border-[#27272a] border-[#e2e8f0] space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold dark:text-zinc-200 text-[#0f172a] flex items-center gap-1.5">
                      <SlidersHorizontal className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />
                      Voice &amp; Tone Feel
                    </span>
                    <span className="text-[10px] dark:text-violet-300 text-[#4a2e10] dark:bg-violet-950/50 bg-[#f5f0e8] px-2 py-0.5 rounded-full font-medium border dark:border-violet-800/40 border-[#cbd5e1]">
                      Editable anytime
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-medium">
                      <span className="dark:text-zinc-400 text-[#475569]">
                        Directness
                      </span>
                      <span className="dark:text-zinc-100 text-[#0f172a] font-bold">
                        {toneAssertiveness}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="40"
                      max="100"
                      value={toneAssertiveness}
                      onChange={(e) =>
                        setToneAssertiveness(Number(e.target.value))
                      }
                      className="w-full h-1 dark:bg-[#27272a] bg-[#e2e8f0] rounded-lg appearance-none cursor-pointer accent-violet-600 dark:accent-violet-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between text-[11px] font-medium">
                      <span className="dark:text-zinc-400 text-[#475569]">
                        Opening Punch
                      </span>
                      <span className="dark:text-zinc-100 text-[#0f172a] font-bold">
                        {hookTension}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min="40"
                      max="100"
                      value={hookTension}
                      onChange={(e) => setHookTension(Number(e.target.value))}
                      className="w-full h-1 dark:bg-[#27272a] bg-[#e2e8f0] rounded-lg appearance-none cursor-pointer accent-violet-600 dark:accent-violet-500"
                    />
                  </div>

                  <div className="pt-1 border-t dark:border-[#27272a] border-[#f1f5f9]">
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { p: "Instagram", f: "Reels & Slides" },
                        { p: "YT Shorts", f: "60s Vertical" },
                        { p: "YouTube", f: "Longform" },
                      ].map((item) => (
                        <div
                          key={item.p}
                          className="p-2 rounded-lg dark:bg-[#17171b] dark:border-[#27272a] bg-[#fafafc] border border-[#e2e8f0] text-center"
                        >
                          <div className="text-[10px] dark:text-zinc-400 text-[#64748b] font-medium">
                            {item.p}
                          </div>
                          <div className="text-[11px] font-bold dark:text-zinc-200 text-[#0f172a] mt-0.5">
                            {item.f}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="/signup"
                  className="w-full py-2.5 px-4 rounded-xl bg-violet-600 hover:bg-violet-500 dark:bg-violet-600 dark:hover:bg-violet-500 text-white font-semibold text-xs tracking-wide flex items-center justify-center gap-2 transition-all hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(139,92,246,0.4)] shadow-sm"
                >
                  Open Your Script Workspace
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </Card3DTilt>
      </motion.div>
    </motion.div>
  );
}
