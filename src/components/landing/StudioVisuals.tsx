"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
} from "framer-motion";
import {
  Video,
  Mic,
  Film,
  CalendarDays,
  Play,
  Pause,
} from "lucide-react";
import { CurtainImageReveal, ParallaxFloat } from "./ScrollMotion";

const STUDIO_MODES = {
  reels: {
    label: "IG Reels",
    meta: "00:45 · 145 WPM",
    quote:
      "Stop writing video scripts like essays — say the real point first.",
    sub: "3 shot notes · 9:16 vertical",
  },
  shorts: {
    label: "YT Shorts",
    meta: "00:58 · 155 WPM",
    quote:
      "Here is the one habit that changed how I film every single week.",
    sub: "Fast cutaway · 9:16 loop",
  },
  longform: {
    label: "YouTube",
    meta: "08:20 · 135 WPM",
    quote:
      "Most creators burn out because they write and film on the same day.",
    sub: "4 chapters · 16:9 studio",
  },
} as const;

/**
 * Interactive Hero Studio Visual:
 * Switchable formats, clickable cadence player, and floating parallax cards.
 */
export function HeroStudioVisual() {
  const [mode, setMode] = useState<keyof typeof STUDIO_MODES>("reels");
  const [isPlaying, setIsPlaying] = useState(true);
  const active = STUDIO_MODES[mode];

  return (
    <div className="relative w-full max-w-5xl mx-auto mt-10 lg:mt-14 px-4 select-none">
      <CurtainImageReveal className="relative rounded-3xl border dark:border-zinc-800/80 border-slate-200 dark:bg-[#111115] bg-white shadow-[0_24px_70px_-20px_rgba(15,23,42,0.12)] dark:shadow-[0_28px_80px_-20px_rgba(0,0,0,0.75)]">
        <div className="relative min-h-[340px] sm:min-h-[400px] p-6 sm:p-10 flex flex-col justify-between overflow-hidden">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-dot-pattern opacity-70"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 right-10 w-80 h-80 rounded-full dark:bg-violet-500/15 bg-violet-500/8 blur-[90px]"
          />

          {/* Interactive Top Studio Bar */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 p-1 rounded-full dark:bg-zinc-900/90 bg-slate-100 border dark:border-zinc-800 border-slate-200">
              {(Object.keys(STUDIO_MODES) as Array<keyof typeof STUDIO_MODES>).map(
                (key) => {
                  const isActive = mode === key;
                  return (
                    <button
                      key={key}
                      onClick={() => setMode(key)}
                      className={`relative px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                        isActive
                          ? "text-white"
                          : "dark:text-zinc-400 dark:hover:text-zinc-200 text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="heroStudioModePill"
                          transition={{
                            type: "spring",
                            stiffness: 420,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-violet-600 shadow-xs"
                        />
                      )}
                      <span className="relative z-10">
                        {STUDIO_MODES[key].label}
                      </span>
                    </button>
                  );
                }
              )}
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full dark:bg-zinc-900 bg-slate-100 border dark:border-zinc-800 border-slate-200 text-[11px] font-medium dark:text-zinc-300 text-slate-700 hover:border-violet-500/40 transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-3 h-3 text-violet-500" />
                ) : (
                  <Play className="w-3 h-3 text-violet-500 fill-violet-500" />
                )}
                <span>{isPlaying ? "Playing cadence" : "Paused"}</span>
              </button>
              <div className="text-[11px] font-mono dark:text-zinc-500 text-slate-400">
                {active.meta}
              </div>
            </div>
          </div>

          {/* Centerpiece */}
          <div className="relative z-10 my-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left: Animated SVG Studio Lens & Cadence Bars */}
            <div className="lg:col-span-7 flex items-center justify-center">
              <svg
                viewBox="0 0 420 220"
                fill="none"
                className="w-full max-w-[420px] h-auto"
                aria-hidden
              >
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

                <motion.circle
                  cx="130"
                  cy="110"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  animate={isPlaying ? { rotate: 360 } : undefined}
                  transition={{
                    duration: 24,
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
                    animate={
                      isPlaying
                        ? { scaleY: [1, 0.5, 1.18, 0.72, 1] }
                        : { scaleY: 0.45 }
                    }
                    transition={{
                      duration: 1.8 + (i % 3) * 0.35,
                      repeat: isPlaying ? Infinity : 0,
                      delay: i * 0.1,
                      ease: "easeInOut",
                    }}
                    style={{ transformOrigin: `${227.5 + i * 16}px 110px` }}
                  />
                ))}
              </svg>
            </div>

            {/* Right: Interactive Floating Parallax Cards */}
            <div className="lg:col-span-5 space-y-3">
              <ParallaxFloat offset={14}>
                <motion.div
                  whileHover={{ y: -2, scale: 1.01 }}
                  className="p-4 rounded-2xl dark:bg-[#18181d] bg-slate-900 text-white border dark:border-violet-500/30 border-slate-800 shadow-md"
                >
                  <div className="flex items-center justify-between text-[11px] text-violet-300 font-semibold mb-1.5">
                    <span>OPENING · 0–3s</span>
                    <Video className="w-3.5 h-3.5" />
                  </div>
                  <AnimatePresence mode="wait">
                    <motion.p
                      key={mode}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2 }}
                      className="text-xs sm:text-sm text-slate-100 leading-relaxed"
                    >
                      &quot;{active.quote}&quot;
                    </motion.p>
                  </AnimatePresence>
                </motion.div>
              </ParallaxFloat>

              <ParallaxFloat offset={-10}>
                <motion.div
                  whileHover={{ y: -2, scale: 1.01 }}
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
                        {active.sub}
                      </div>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-violet-600 dark:text-violet-400">
                    Ready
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
    { label: "01 · Face" },
    { label: "02 · Cutaway" },
    { label: "03 · Wrap" },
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

const TUNNEL_FRAMES = [
  {
    id: 0,
    x: -240,
    y: -135,
    rotate: -4,
    depth: 1.2,
    start: 0.0,
    peak: 0.36,
    end: 0.72,
    src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80",
    alt: "Camera lens for filming content",
    tag: "01 · Camera",
  },
  {
    id: 1,
    x: 240,
    y: -115,
    rotate: 5,
    depth: 1.0,
    start: 0.1,
    peak: 0.46,
    end: 0.8,
    src: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
    alt: "Studio microphone for voice recording",
    tag: "02 · Voice",
  },
  {
    id: 2,
    x: -220,
    y: 135,
    rotate: 3,
    depth: 1.35,
    start: 0.2,
    peak: 0.56,
    end: 0.88,
    src: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80",
    alt: "Video editing desk setup",
    tag: "03 · Edit",
  },
  {
    id: 3,
    x: 230,
    y: 125,
    rotate: -5,
    depth: 1.15,
    start: 0.3,
    peak: 0.66,
    end: 0.96,
    src: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=800&q=80",
    alt: "Writing notes and learning",
    tag: "04 · Script",
  },
  {
    id: 4,
    x: 0,
    y: -155,
    rotate: 2,
    depth: 1.4,
    start: 0.42,
    peak: 0.76,
    end: 1.0,
    src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80",
    alt: "Creator filming on location",
    tag: "05 · Shoot",
  },
];

function TunnelFramePlate({
  frame,
  progress,
  mouseX,
  mouseY,
}: {
  frame: (typeof TUNNEL_FRAMES)[number];
  progress: ReturnType<typeof useSpring>;
  mouseX: ReturnType<typeof useSpring>;
  mouseY: ReturnType<typeof useSpring>;
}) {
  const [hovered, setHovered] = useState(false);

  const scale = useTransform(
    progress,
    [frame.start, frame.peak, frame.end],
    [0.38, 1, 1.72]
  );
  const opacity = useTransform(
    progress,
    [frame.start, frame.start + 0.14, frame.peak, frame.end - 0.12, frame.end],
    [0, 0.95, 1, 0.75, 0]
  );

  // Smooth GPU-only radial drift outwards as plates approach the viewer
  const baseX = useTransform(
    progress,
    [frame.start, frame.peak, frame.end],
    [frame.x * 0.35, frame.x, frame.x * 1.45]
  );
  const baseY = useTransform(
    progress,
    [frame.start, frame.peak, frame.end],
    [frame.y * 0.35, frame.y, frame.y * 1.45]
  );

  const steerX = useTransform(mouseX, (v) => v * frame.depth);
  const steerY = useTransform(mouseY, (v) => v * frame.depth);

  const x = useTransform([baseX, steerX], ([bx, sx]) => (bx as number) + (sx as number));
  const y = useTransform([baseY, steerY], ([by, sy]) => (by as number) + (sy as number));

  return (
    <motion.div
      style={{
        left: "50%",
        top: "50%",
        marginLeft: "-135px",
        marginTop: "-100px",
        x,
        y,
        scale,
        opacity,
        rotate: frame.rotate,
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group absolute w-[220px] sm:w-[270px] aspect-[4/3] rounded-2xl border dark:border-white/15 border-slate-200/90 dark:bg-[#111115] bg-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.48)] overflow-hidden will-change-transform cursor-pointer transition-shadow duration-300 hover:shadow-[0_0_36px_rgba(139,92,246,0.45)] hover:border-violet-400/60"
    >
      <div className="relative w-full h-full">
        <img
          src={frame.src}
          alt={frame.alt}
          loading="eager"
          className={`w-full h-full object-cover transition-transform duration-500 ${
            hovered ? "scale-108" : "scale-100"
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-violet-950/15" />
        <div
          className={`absolute bottom-2.5 left-3 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-[10px] font-semibold tracking-wide text-white transition-all duration-200 ${
            hovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
          }`}
        >
          {frame.tag}
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Buttery 60fps GPU-composited 3D Photo Tunnel with mouse-parallax steering
 * and hoverable interactive studio frames.
 */
export function PhotoTunnel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  // Snappier spring so fast scroll feels immediate and silky smooth
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    mass: 0.25,
  });

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 120, damping: 20 });
  const mouseY = useSpring(rawMouseY, { stiffness: 120, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawMouseX.set(nx * -38);
    rawMouseY.set(ny * -28);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  const titleOpacity = useTransform(
    smoothProgress,
    [0.18, 0.42, 0.68, 0.88],
    [0, 1, 1, 0]
  );
  const titleScale = useTransform(
    smoothProgress,
    [0.18, 0.5, 0.88],
    [0.92, 1, 1.08]
  );
  const ringScale = useTransform(smoothProgress, [0, 1], [0.7, 1.35]);

  return (
    <div ref={containerRef} className="relative h-[155vh] w-full select-none">
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center"
      >
        {/* Subtle radial tunnel vignette */}
        <div className="pointer-events-none absolute inset-0 dark:bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.14)_0%,transparent_64%)] bg-[radial-gradient(circle_at_center,rgba(124,58,237,0.07)_0%,transparent_64%)]" />

        {/* Expanding depth rings for tunnel perspective */}
        <motion.div
          aria-hidden
          style={{ scale: ringScale }}
          className="pointer-events-none absolute w-[320px] h-[320px] sm:w-[480px] sm:h-[480px] rounded-full border dark:border-violet-500/15 border-violet-500/10"
        />
        <motion.div
          aria-hidden
          style={{ scale: ringScale }}
          className="pointer-events-none absolute w-[520px] h-[520px] sm:w-[760px] sm:h-[760px] rounded-full border dark:border-zinc-800/50 border-slate-200/70"
        />

        {/* Center cinema crosshair & scroll-fading anchor */}
        <motion.div
          style={{ opacity: titleOpacity, scale: titleScale }}
          className="pointer-events-none relative z-10 text-center space-y-2"
        >
          <div className="mx-auto w-9 h-9 rounded-full border dark:border-zinc-800 border-slate-200/80 flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-violet-500" />
          </div>
          <p className="text-xs font-medium tracking-widest uppercase dark:text-zinc-400 text-slate-500">
            Every frame, planned
          </p>
        </motion.div>

        {/* GPU-composited flying studio frames */}
        <div className="absolute inset-0">
          {TUNNEL_FRAMES.map((frame) => (
            <TunnelFramePlate
              key={frame.id}
              frame={frame}
              progress={smoothProgress}
              mouseX={mouseX}
              mouseY={mouseY}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
