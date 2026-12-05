"use client";

import React from "react";
import { motion } from "framer-motion";
import { Video, Mic, Film, CalendarDays } from "lucide-react";
import { CurtainImageReveal, ParallaxFloat } from "./ScrollMotion";

/**
 * Bespoke animated Hero Studio illustration:
 * Camera lens aperture, waveform bars, and floating parallax script cards.
 */
export function HeroStudioVisual() {
  return (
    <div className="relative w-full max-w-5xl mx-auto mt-12 lg:mt-16 px-4 select-none">
      <CurtainImageReveal className="relative rounded-3xl border dark:border-zinc-800/80 border-slate-200 dark:bg-[#111115] bg-white shadow-[0_24px_70px_-20px_rgba(15,23,42,0.12)] dark:shadow-[0_28px_80px_-20px_rgba(0,0,0,0.75)]">
        <div className="relative min-h-[340px] sm:min-h-[400px] p-6 sm:p-10 flex flex-col justify-between overflow-hidden">
          {/* Subtle architectural dot grid inside canvas */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-70"
          />

          {/* Ambient violet studio rim glow */}
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 right-10 w-80 h-80 rounded-full dark:bg-violet-500/15 bg-violet-500/8 blur-[90px]"
          />

          {/* Top Studio Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full dark:bg-zinc-900/90 bg-slate-100 border dark:border-zinc-800 border-slate-200 text-xs font-medium dark:text-zinc-300 text-slate-700">
              <span className="w-2 h-2 rounded-full bg-violet-500" />
              <span>Creator Studio</span>
            </div>
            <div className="text-[11px] font-mono dark:text-zinc-500 text-slate-400">
              00:45 · 145 WPM
            </div>
          </div>

          {/* Centerpiece: Animated Camera Aperture + Voice Cadence Wave */}
          <div className="relative z-10 my-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left: Animated SVG Studio Lens & Script Lines */}
            <div className="lg:col-span-7 flex items-center justify-center">
              <svg
                viewBox="0 0 420 220"
                fill="none"
                className="w-full max-w-[420px] h-auto"
                aria-hidden
              >
                {/* Outer studio frame */}
                <motion.rect
                  x="16"
                  y="16"
                  width="388"
                  height="188"
                  rx="20"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  initial={{ pathLength: 0, opacity: 0.2 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  className="text-slate-300 dark:text-zinc-800"
                />

                {/* Rotating aperture ring */}
                <motion.circle
                  cx="130"
                  cy="110"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 28,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  style={{ transformOrigin: "130px 110px" }}
                  className="text-violet-500/60 dark:text-violet-400/50"
                />
                <motion.circle
                  cx="130"
                  cy="110"
                  r="42"
                  stroke="currentColor"
                  strokeWidth="2"
                  initial={{ scale: 0.85, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-violet-600 dark:text-violet-400"
                />
                <circle
                  cx="130"
                  cy="110"
                  r="16"
                  className="fill-violet-500/20 dark:fill-violet-400/20"
                />
                <circle
                  cx="130"
                  cy="110"
                  r="6"
                  className="fill-violet-600 dark:fill-violet-400"
                />

                {/* Animated audio cadence bars */}
                {[28, 46, 62, 38, 54, 70, 44, 30, 52, 36].map((h, i) => (
                  <motion.rect
                    key={i}
                    x={224 + i * 16}
                    y={110 - h / 2}
                    width="7"
                    height={h}
                    rx="3.5"
                    className={
                      i % 3 === 0
                        ? "fill-violet-600 dark:fill-violet-400"
                        : "fill-slate-300 dark:fill-zinc-700"
                    }
                    animate={{
                      scaleY: [1, 0.55, 1.15, 0.75, 1],
                    }}
                    transition={{
                      duration: 2.2 + (i % 3) * 0.4,
                      repeat: Infinity,
                      delay: i * 0.12,
                      ease: "easeInOut",
                    }}
                    style={{ transformOrigin: `${227.5 + i * 16}px 110px` }}
                  />
                ))}
              </svg>
            </div>

            {/* Right: Floating Parallax Cards */}
            <div className="lg:col-span-5 space-y-3">
              <ParallaxFloat offset={14}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="p-4 rounded-2xl dark:bg-[#18181d] bg-slate-900 text-white border dark:border-violet-500/30 border-slate-800 shadow-md"
                >
                  <div className="flex items-center justify-between text-[11px] text-violet-300 font-semibold mb-1.5">
                    <span>OPENING · 0–3s</span>
                    <Video className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
                    &quot;Stop writing video scripts like essays — say the real
                    point first.&quot;
                  </p>
                </motion.div>
              </ParallaxFloat>

              <ParallaxFloat offset={-10}>
                <motion.div
                  whileHover={{ x: 4 }}
                  className="p-4 rounded-2xl dark:bg-[#16161b] bg-slate-50 border dark:border-zinc-800 border-slate-200 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-violet-600/15 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                      <Mic className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold dark:text-zinc-100 text-slate-900">
                        Your natural cadence
                      </div>
                      <div className="text-[11px] dark:text-zinc-400 text-slate-500">
                        3 shot notes · ready to film
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                    01 / 03
                  </span>
                </motion.div>
              </ParallaxFloat>
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="relative z-10 pt-4 border-t dark:border-zinc-800/70 border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs dark:text-zinc-400 text-slate-500">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <Film className="w-3.5 h-3.5 text-violet-500" />
                Reels &amp; Shorts
              </span>
              <span className="flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5 text-violet-500" />
                Weekly Plan
              </span>
            </div>
            <a
              href="/signup"
              className="text-violet-600 dark:text-violet-400 font-semibold hover:underline"
            >
              Open workspace →
            </a>
          </div>
        </div>
      </CurtainImageReveal>
    </div>
  );
}

/**
 * Bespoke animated voice ribbon illustration for the Bento showcase.
 */
export function VoiceWaveVisual() {
  return (
    <div className="relative h-28 w-full rounded-xl dark:bg-[#0c0c0f] bg-slate-50 border dark:border-zinc-800/80 border-slate-200 overflow-hidden flex items-center justify-center">
      <svg
        viewBox="0 0 360 100"
        fill="none"
        className="w-full h-full px-4"
        aria-hidden
      >
        <motion.path
          d="M0 50 C 60 15, 110 85, 180 50 C 250 15, 300 85, 360 50"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-violet-500"
        />
        <motion.path
          d="M0 56 C 70 80, 120 20, 180 54 C 240 88, 290 25, 360 56"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-violet-400/45"
        />
      </svg>
    </div>
  );
}

/**
 * Bespoke animated filming storyboard strip visual.
 */
export function StoryboardVisual() {
  const frames = [
    { label: "01 · Face", w: "w-1/3" },
    { label: "02 · Cutaway", w: "w-1/3" },
    { label: "03 · Wrap", w: "w-1/3" },
  ];

  return (
    <div className="grid grid-cols-3 gap-2">
      {frames.map((f, idx) => (
        <motion.div
          key={f.label}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: idx * 0.08 }}
          whileHover={{ y: -3 }}
          className="p-3 rounded-xl dark:bg-[#0e0e11] bg-slate-50 border dark:border-zinc-800 border-slate-200 space-y-2"
        >
          <div className="h-10 rounded-lg dark:bg-zinc-900 bg-white border dark:border-zinc-800 border-slate-200 flex items-center justify-center">
            <span
              className={`h-1.5 rounded-full ${
                idx === 0
                  ? "w-6 bg-violet-500"
                  : idx === 1
                    ? "w-8 bg-slate-400 dark:bg-zinc-600"
                    : "w-5 bg-violet-400"
              }`}
            />
          </div>
          <div className="text-[10px] font-semibold dark:text-zinc-300 text-slate-700 text-center">
            {f.label}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
