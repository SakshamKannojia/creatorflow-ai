"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Feather,
  Layers,
  Video,
  Calendar,
  CheckCircle2,
  Copy,
  Check,
  Zap,
  Clock,
  Radio,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface WorkflowScenario {
  id: string;
  topic: string;
  category: string;
  format: string;
  voiceMatch: string;
  hook: string;
  hookType: string;
  toneNote: string;
  scriptLines: { time: string; type: string; content: string }[];
  blueprints: { type: string; cue: string; note: string }[];
  schedule: { day: string; time: string; channel: string; goal: string };
}

const SCENARIOS: WorkflowScenario[] = [
  {
    id: "storytelling",
    topic: "Why Talking to a Camera Feels Awkward at First",
    category: "Storytelling",
    format: "IG Reel & YT Short",
    voiceMatch: "98% Voice Match",
    hookType: "Honest Confession",
    toneNote: "Warm, Relatable, Unscripted Feel",
    hook: "The weirdest part about starting on video isn't the lighting or the mic — it's hearing yourself talk to a piece of glass.",
    scriptLines: [
      {
        time: "0:00 – 0:05",
        type: "OPENING",
        content:
          "My first ten videos never got posted because I kept trying to sound like a polished presenter instead of myself.",
      },
      {
        time: "0:05 – 0:26",
        type: "STORY",
        content:
          "Everything clicked the day I stopped memorizing full paragraphs and only wrote three bullet points I would tell a friend.",
      },
      {
        time: "0:26 – 0:44",
        type: "TAKEAWAY",
        content:
          "When you drop the radio-host voice and talk at your normal speed, people actually trust what you're saying.",
      },
      {
        time: "0:44 – 0:55",
        type: "CLOSING",
        content:
          "Try filming your next clip in one messy take just to practice — it gets way easier by video five.",
      },
    ],
    blueprints: [
      {
        type: "A-Roll",
        cue: "Sit near a window, relaxed framing",
        note: "Normal speaking speed (~145 WPM), natural pauses",
      },
      {
        type: "B-Roll",
        cue: "Quick phone clip of jotting 3 bullets in notes",
        note: "Cut over the middle sentence for breathing room",
      },
      {
        type: "Caption",
        cue: "Simple lowercase subtitles at bottom-third",
        note: "No flashy bouncing text — easy to read",
      },
    ],
    schedule: {
      day: "Tuesday",
      time: "18:30",
      channel: "Instagram Reels & YouTube Shorts",
      goal: "Saved & shared with newer creators",
    },
  },
  {
    id: "founder-notes",
    topic: "What We Learned Building Without Paid Ads",
    category: "Founder Notes",
    format: "Reel & Short Video",
    voiceMatch: "96% Voice Match",
    hookType: "Real Numbers & Lesson",
    toneNote: "Plainspoken, Candid, Zero Hype",
    hook: "We spent our first budget on ads before realizing honest behind-the-scenes clips brought in 4x more replies.",
    scriptLines: [
      {
        time: "0:00 – 0:06",
        type: "OPENING",
        content:
          "If you haven't shared ten raw videos explaining what you're building, paid ads usually just speed up silence.",
      },
      {
        time: "0:06 – 0:28",
        type: "BREAKDOWN",
        content:
          "Instead of polished launch trailers, we started filming quick screen recordings fixing real bugs people asked about.",
      },
      {
        time: "0:28 – 0:48",
        type: "LESSON",
        content:
          "People don't really connect with slick brand slogans — they trust seeing the actual person solving the problem.",
      },
      {
        time: "0:48 – 0:58",
        type: "CLOSING",
        content:
          "Pick one thing you fixed this week and explain it in 45 seconds like you're telling a teammate.",
      },
    ],
    blueprints: [
      {
        type: "A-Roll",
        cue: "Casual desk setup with warm lamp light",
        note: "Direct, calm delivery — zero stiff posture",
      },
      {
        type: "B-Roll",
        cue: "Short screen capture fixing a real customer ticket",
        note: "Smooth zoom onto the part that matters",
      },
      {
        type: "On-Screen",
        cue: "3 plain takeaways fading in one by one",
        note: "Synced softly to your voiceover",
      },
    ],
    schedule: {
      day: "Thursday",
      time: "14:00",
      channel: "Instagram & YouTube",
      goal: "High watch-through & thoughtful DMs",
    },
  },
  {
    id: "creator-routine",
    topic: "How I Film Four Short Videos in One Afternoon",
    category: "Creator Routine",
    format: "30s Short-Form",
    voiceMatch: "99% Voice Match",
    hookType: "Curiosity & Relief",
    toneNote: "Practical, Calm, Step-by-Step",
    hook: "The fastest way to burn out as a creator is trying to think of an idea, write it, and film it all in the same morning.",
    scriptLines: [
      {
        time: "0:00 – 0:05",
        type: "OPENING",
        content:
          "Whenever you combine brainstorming and filming into one sitting, staring at the camera feels exhausting.",
      },
      {
        time: "0:05 – 0:20",
        type: "ROUTINE",
        content:
          "I jot rough thoughts during walks, turn four of them into short talking scripts on Monday, and film them all on Wednesday.",
      },
      {
        time: "0:20 – 0:30",
        type: "CLOSING",
        content:
          "Separate writing days from filming days once and your whole week opens back up.",
      },
    ],
    blueprints: [
      {
        type: "A-Roll",
        cue: "Handheld walk-and-talk start, then desk finish",
        note: "Keep audio crisp with a small clip-on mic",
      },
      {
        type: "B-Roll",
        cue: "Coffee pour + opening laptop to script queue",
        note: "Natural pace, warm color tone",
      },
      {
        type: "Text Cue",
        cue: "Step 1 (Collect) → Step 2 (Script) → Step 3 (Film)",
        note: "Clean slide-in along the side",
      },
    ],
    schedule: {
      day: "Sunday",
      time: "17:00",
      channel: "Instagram Reels & YouTube Shorts",
      goal: "Bookmarkable weekly habit reference",
    },
  },
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? 56 : -56,
    scale: 0.97,
    opacity: 0,
    filter: "blur(5px)",
  }),
  center: {
    x: 0,
    scale: 1,
    opacity: 1,
    filter: "blur(0px)",
  },
  exit: (direction: number) => ({
    x: direction >= 0 ? -56 : 56,
    scale: 0.97,
    opacity: 0,
    filter: "blur(5px)",
  }),
};

export default function InteractiveWorkflowSimulator() {
  const [activeScenarioIndex, setActiveScenarioIndex] = useState(0);
  const [activeStep, setActiveStep] = useState<0 | 1 | 2 | 3>(0);
  const [direction, setDirection] = useState(1);
  const [isCopied, setIsCopied] = useState(false);

  const scenario = SCENARIOS[activeScenarioIndex];

  const steps = [
    { id: 0, label: "Your Voice", icon: <Layers className="w-4 h-4" /> },
    { id: 1, label: "Script Draft", icon: <Feather className="w-4 h-4" /> },
    { id: 2, label: "Shot Notes", icon: <Video className="w-4 h-4" /> },
    { id: 3, label: "Filming Plan", icon: <Calendar className="w-4 h-4" /> },
  ] as const;

  const goToStep = (nextStep: 0 | 1 | 2 | 3) => {
    setDirection(nextStep >= activeStep ? 1 : -1);
    setActiveStep(nextStep);
  };

  const goToScenario = (index: number) => {
    setDirection(index >= activeScenarioIndex ? 1 : -1);
    setActiveScenarioIndex(index);
    setActiveStep(0);
  };

  const handleCopy = () => {
    const text = scenario.scriptLines
      .map((l) => `${l.time} [${l.type}]: ${l.content}`)
      .join("\n");
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-5xl mx-auto rounded-2xl border dark:border-[#27272a] border-[#e2e8f0] dark:bg-[#121215] bg-white p-6 sm:p-8 shadow-[0_12px_40px_-15px_rgba(107,66,38,0.10)] dark:shadow-[0_16px_44px_-15px_rgba(0,0,0,0.55)] space-y-6">
      {/* Top Console Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b dark:border-[#27272a] border-[#f1f5f9]">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider dark:text-violet-400 text-violet-800">
              Slide-by-Slide Walkthrough
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full dark:bg-[#1c1c21] dark:text-zinc-300 bg-[#f1f5f9] text-[#475569] font-mono">
              Interactive
            </span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold dark:text-zinc-100 text-[#0f172a] tracking-tight">
            Watch a rough idea turn into your script
          </h3>
        </div>

        {/* Creator Scenario Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {SCENARIOS.map((sc, i) => (
            <button
              key={sc.id}
              onClick={() => goToScenario(i)}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${activeScenarioIndex === i
                ? "text-white font-semibold"
                : "dark:bg-[#18181c] dark:text-zinc-400 dark:hover:bg-[#27272a] dark:hover:text-zinc-200 bg-[#f1f5f9] text-[#475569] hover:bg-[#e2e8f0] hover:text-[#0f172a]"
                }`}
            >
              {activeScenarioIndex === i && (
                <motion.span
                  layoutId="simScenarioPill"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  className="absolute inset-0 rounded-lg bg-violet-600 shadow-xs"
                />
              )}
              <span className="relative z-10">{sc.category}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Pipeline Step Navigator */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        {steps.map((st) => {
          const isCurrent = activeStep === st.id;
          return (
            <button
              key={st.id}
              onClick={() => goToStep(st.id)}
              className={`relative flex items-center gap-3 p-3.5 rounded-xl border text-left transition-all ${isCurrent
                ? "dark:bg-violet-950/35 dark:border-violet-700/60 dark:text-zinc-100 bg-violet-50/75 border-violet-300 text-[#0f172a] shadow-xs"
                : "dark:bg-[#0e0e11] dark:border-[#27272a] dark:text-zinc-400 dark:hover:border-[#38383f] dark:hover:text-zinc-200 bg-[#fafafc] border-[#e2e8f0] text-[#475569] hover:border-[#cbd5e1] hover:text-[#0f172a]"
                }`}
            >
              <div
                className={`p-2 rounded-lg transition-colors ${isCurrent
                  ? "bg-violet-600 text-white shadow-xs"
                  : "dark:bg-[#18181c] dark:border dark:border-[#27272a] dark:text-zinc-400 bg-white border border-[#e2e8f0] text-[#64748b]"
                  }`}
              >
                {st.icon}
              </div>
              <div className="min-w-0">
                <div className="text-[10px] dark:text-zinc-400 text-[#64748b] uppercase tracking-wider font-semibold">
                  Slide 0{st.id + 1}
                </div>
                <div className="text-xs font-semibold truncate dark:text-zinc-200 text-[#0f172a]">
                  {st.label}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Interactive Slide Stage */}
      <div className="relative min-h-[345px] rounded-xl border dark:border-[#27272a] border-[#e2e8f0] dark:bg-[#0d0d10] bg-[#fafafc] p-5 sm:p-6 overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          {/* SLIDE 0: YOUR VOICE */}
          {activeStep === 0 && (
            <motion.div
              key={`${scenario.id}-voice`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs dark:text-violet-400 text-violet-800 font-semibold uppercase tracking-wider mb-1">
                    Idea &amp; Angle
                  </div>
                  <h4 className="text-lg sm:text-xl font-bold dark:text-zinc-100 text-[#0f172a]">
                    &quot;{scenario.topic}&quot;
                  </h4>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <div className="px-3 py-1 rounded-full dark:bg-violet-950/50 dark:border-violet-800/50 dark:text-violet-300 bg-violet-50 border border-violet-200 text-violet-800 text-xs font-semibold flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />
                    {scenario.voiceMatch}
                  </div>
                  <div className="px-3 py-1 rounded-full dark:bg-[#18181c] dark:border-[#27272a] dark:text-zinc-300 bg-violet-50 border border-violet-200 text-violet-800 text-xs font-medium">
                    {scenario.format}
                  </div>
                </div>
              </div>

              {/* Attribute Gauges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl dark:bg-[#121215] dark:border-[#27272a] bg-white border border-[#e2e8f0] shadow-xs space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="dark:text-zinc-400 text-[#475569] font-medium">
                      Opening Curiosity
                    </span>
                    <span className="text-violet-600 dark:text-violet-400 font-bold">
                      95%
                    </span>
                  </div>
                  <div className="w-full dark:bg-[#27272a] bg-[#e2e8f0] h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "95%" }}
                      transition={{ duration: 0.45, ease: "easeOut" }}
                      className="bg-violet-600 dark:bg-violet-500 h-full rounded-full"
                    />
                  </div>
                  <p className="text-[11px] dark:text-zinc-400 text-[#64748b]">
                    Style:{" "}
                    <span className="dark:text-zinc-200 text-[#0f172a] font-medium">
                      {scenario.hookType}
                    </span>
                  </p>
                </div>

                <div className="p-4 rounded-xl dark:bg-[#121215] dark:border-[#27272a] bg-white border border-[#e2e8f0] shadow-xs space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="dark:text-zinc-400 text-[#475569] font-medium">
                      Natural Talking Speed
                    </span>
                    <span className="dark:text-zinc-200 text-[#475569] font-bold">
                      145 WPM
                    </span>
                  </div>
                  <div className="w-full dark:bg-[#27272a] bg-[#e2e8f0] h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "86%" }}
                      transition={{
                        duration: 0.45,
                        delay: 0.06,
                        ease: "easeOut",
                      }}
                      className="bg-violet-700 dark:bg-violet-500 h-full rounded-full"
                    />
                  </div>
                  <p className="text-[11px] dark:text-zinc-400 text-[#64748b]">
                    Read time:{" "}
                    <span className="dark:text-zinc-200 text-[#0f172a] font-medium">
                      0:45 – 0:55 min
                    </span>
                  </p>
                </div>

                <div className="p-4 rounded-xl dark:bg-[#121215] dark:border-[#27272a] bg-white border border-[#e2e8f0] shadow-xs space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="dark:text-zinc-400 text-[#475569] font-medium">
                      Sound &amp; Delivery
                    </span>
                    <span className="dark:text-violet-400 text-violet-800 font-bold">
                      Human Feel
                    </span>
                  </div>
                  <div className="w-full dark:bg-[#27272a] bg-[#e2e8f0] h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "92%" }}
                      transition={{
                        duration: 0.45,
                        delay: 0.12,
                        ease: "easeOut",
                      }}
                      className="bg-violet-600 h-full rounded-full"
                    />
                  </div>
                  <p className="text-[11px] dark:text-zinc-400 text-[#64748b]">
                    Tone:{" "}
                    <span className="dark:text-zinc-200 text-[#0f172a] font-medium">
                      {scenario.toneNote}
                    </span>
                  </p>
                </div>
              </div>

              {/* Generated Opening Highlight */}
              <div className="p-4 rounded-xl dark:bg-violet-950/30 dark:border-violet-800/40 bg-violet-50/70 border border-violet-200/80">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider dark:text-violet-400 text-violet-800 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                    First 5 Seconds
                  </span>
                  <span className="text-[11px] dark:bg-[#1c1c21] dark:text-violet-300 dark:border-[#323238] text-violet-800 font-semibold flex items-center gap-1 bg-white px-2.5 py-0.5 rounded-full border border-violet-200">
                    <CheckCircle2 className="w-3 h-3 text-violet-500 dark:text-violet-400" />{" "}
                    Easy to say out loud
                  </span>
                </div>
                <p className="text-sm font-semibold dark:text-zinc-100 text-[#0f172a] leading-relaxed">
                  &quot;{scenario.hook}&quot;
                </p>
              </div>
            </motion.div>
          )}

          {/* SLIDE 1: SCRIPT DRAFT */}
          {activeStep === 1 && (
            <motion.div
              key={`${scenario.id}-script`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between pb-3 border-b dark:border-[#27272a] border-[#f1f5f9]">
                <div className="flex items-center gap-2">
                  <Feather className="w-4 h-4 text-violet-600 dark:text-violet-400" />
                  <span className="text-sm font-bold dark:text-zinc-100 text-[#0f172a]">
                    Ready-to-Read Script
                  </span>
                </div>
                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg dark:bg-[#18181c] dark:border-[#2e2e33] dark:text-zinc-300 dark:hover:border-[#3f3f46] bg-white border border-[#e2e8f0] hover:border-[#cbd5e1] text-[#475569] text-xs font-medium flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  {isCopied ? (
                    <Check className="w-3.5 h-3.5 text-violet-500 dark:text-violet-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {isCopied ? "Copied" : "Copy Script"}
                </button>
              </div>

              <div className="space-y-2.5">
                {scenario.scriptLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: i * 0.05 }}
                    className="p-3.5 rounded-xl dark:bg-[#121215] dark:border-[#27272a] dark:hover:border-[#38383f] bg-white border border-[#e2e8f0] hover:border-[#cbd5e1] transition-colors flex flex-col sm:flex-row sm:items-start gap-3 shadow-xs"
                  >
                    <div className="flex sm:flex-col items-center sm:items-start justify-between min-w-[120px]">
                      <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded dark:bg-[#1c1c21] dark:border-[#2e2e33] dark:text-zinc-300 bg-[#f1f5f9] border border-[#e2e8f0] text-[#475569]">
                        {line.time}
                      </span>
                      <span className="text-[10px] font-semibold dark:text-zinc-400 text-[#64748b] uppercase tracking-wider sm:mt-1">
                        {line.type}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm dark:text-zinc-200 text-[#0f172a] leading-relaxed font-sans font-normal">
                      {line.content}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* SLIDE 2: SHOT NOTES */}
          {activeStep === 2 && (
            <motion.div
              key={`${scenario.id}-blueprint`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <div className="text-xs dark:text-zinc-400 text-[#64748b] font-semibold uppercase tracking-wider">
                Camera Framing &amp; Cutaway Notes
              </div>
              <div className="grid gap-2.5">
                {scenario.blueprints.map((bp, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22, delay: i * 0.06 }}
                    className="p-4 rounded-xl dark:bg-[#121215] dark:border-[#27272a] bg-white border border-[#e2e8f0] flex items-start gap-3 shadow-xs"
                  >
                    <div className="w-7 h-7 rounded-lg dark:bg-violet-950/50 dark:border-violet-800/50 dark:text-violet-400 bg-violet-50 border border-violet-200 text-violet-800 flex items-center justify-center font-bold text-xs flex-shrink-0">
                      0{i + 1}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold dark:text-zinc-200 text-[#0f172a] uppercase tracking-wider">
                          {bp.type}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full dark:bg-[#1c1c21] dark:text-zinc-300 bg-[#f1f5f9] text-[#475569] font-medium">
                          Simple setup
                        </span>
                      </div>
                      <div className="text-xs sm:text-sm dark:text-zinc-100 text-[#0f172a] font-semibold">
                        {bp.cue}
                      </div>
                      <div className="text-xs dark:text-zinc-400 text-[#64748b]">
                        {bp.note}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* SLIDE 3: FILMING PLAN */}
          {activeStep === 3 && (
            <motion.div
              key={`${scenario.id}-schedule`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-4"
            >
              <div className="text-xs dark:text-zinc-400 text-[#64748b] font-semibold uppercase tracking-wider">
                Planned Publish Slot
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22 }}
                  className="p-4 rounded-xl dark:bg-[#121215] dark:border-[#27272a] bg-white border border-[#e2e8f0] shadow-xs space-y-2"
                >
                  <div className="text-xs dark:text-zinc-400 text-[#64748b] uppercase tracking-wider font-semibold">
                    Calendar Day
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg dark:bg-violet-950/40 dark:text-violet-400 dark:border-violet-800/40 bg-violet-50 text-violet-700 border border-violet-200">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-base font-bold dark:text-zinc-100 text-[#0f172a]">
                        {scenario.schedule.day} at {scenario.schedule.time}
                      </div>
                      <div className="text-xs dark:text-zinc-400 text-[#64748b]">
                        Scheduled during your quiet filming window
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: 0.06 }}
                  className="p-4 rounded-xl dark:bg-[#121215] dark:border-[#27272a] bg-white border border-[#e2e8f0] shadow-xs space-y-2"
                >
                  <div className="text-xs dark:text-zinc-400 text-[#64748b] uppercase tracking-wider font-semibold">
                    Where It Goes
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-lg dark:bg-[#1c1c21] dark:text-zinc-300 dark:border-[#2e2e33] bg-[#f1f5f9] text-[#475569] border border-[#e2e8f0]">
                      <Radio className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-base font-bold dark:text-zinc-100 text-[#0f172a]">
                        {scenario.schedule.channel}
                      </div>
                      <div className="text-xs text-violet-600 dark:text-violet-400 font-medium">
                        Goal: {scenario.schedule.goal}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, delay: 0.12 }}
                className="p-4 rounded-xl dark:bg-violet-950/30 dark:border-violet-800/40 bg-violet-50/70 border border-violet-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2 text-xs dark:text-violet-300 text-violet-900 font-medium">
                  <CheckCircle2 className="w-4 h-4 text-violet-500 dark:text-violet-400" />
                  Ready to save in your Library, Calendar, or export to Notion
                </div>
                <a
                  href="/generate"
                  className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-xs font-semibold shadow-xs transition-all hover:-translate-y-0.5 text-center"
                >
                  Try Writing One
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Slide Navigation Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t dark:border-[#27272a] border-[#f1f5f9] text-xs dark:text-zinc-400 text-[#64748b]">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-violet-500 dark:bg-violet-400" />
          <span>Written in your natural cadence</span>
          <span className="dark:text-zinc-600 text-[#d4c4b0]">•</span>
          <span>No robotic filler words</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Slide dots */}
          <div className="flex items-center gap-1.5">
            {steps.map((st) => (
              <button
                key={st.id}
                onClick={() => goToStep(st.id)}
                aria-label={`Go to slide ${st.id + 1}`}
                className={`h-1.5 rounded-full transition-all duration-200 ${activeStep === st.id
                  ? "w-5 bg-violet-500 dark:bg-violet-400"
                  : "w-1.5 dark:bg-[#2e2e33] bg-[#cbd5e1] hover:bg-violet-400"
                  }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() =>
                goToStep(((activeStep + 3) % 4) as 0 | 1 | 2 | 3)
              }
              className="p-1.5 rounded-lg dark:bg-[#18181c] dark:hover:bg-[#27272a] bg-[#f1f5f9] hover:bg-[#e2e8f0] dark:text-zinc-300 text-[#475569] transition-colors"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() =>
                goToStep(((activeStep + 1) % 4) as 0 | 1 | 2 | 3)
              }
              className="px-3 py-1.5 rounded-lg dark:bg-[#18181c] dark:hover:bg-[#27272a] bg-[#f1f5f9] hover:bg-[#e2e8f0] text-violet-600 dark:text-violet-400 font-semibold flex items-center gap-1 transition-colors"
            >
              Next Slide
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
