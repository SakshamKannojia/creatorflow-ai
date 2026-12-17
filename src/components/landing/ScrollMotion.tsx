"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useMotionValue,
  useAnimationFrame,
} from "framer-motion";

/**
 * Top scroll progress ribbon.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 right-0 h-[2.5px] z-[60] bg-violet-600 dark:bg-violet-500 shadow-[0_0_12px_rgba(139,92,246,0.75)] pointer-events-none"
    />
  );
}

/**
 * Curtain wipe + slow zoom-out reveal built from scratch for editorial imagery.
 */
export function CurtainImageReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ clipPath: "inset(100% 0% 0% 0%)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`overflow-hidden ${className}`}
    >
      <motion.div
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.05, delay, ease: [0.22, 1, 0.36, 1] }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * Scroll-linked SVG studio wave path that draws itself as the user scrolls.
 */
export function ScrollDrawnWave({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end center"],
  });
  const pathLength = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
  });

  return (
    <div ref={ref} aria-hidden className={`pointer-events-none ${className}`}>
      <svg
        viewBox="0 0 1200 120"
        fill="none"
        className="w-full h-16 sm:h-24 overflow-visible"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M0 78 C 220 12, 380 118, 600 60 C 820 4, 980 108, 1200 38"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          style={{ pathLength }}
          className="text-violet-500/45 dark:text-violet-400/45"
        />
        <motion.path
          d="M0 92 C 260 35, 420 112, 650 72 C 880 32, 1020 96, 1200 54"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 6"
          strokeLinecap="round"
          style={{ pathLength }}
          className="text-slate-400/35 dark:text-zinc-700/70"
        />
      </svg>
    </div>
  );
}

/**
 * Scroll-driven section perspective & scale entrance.
 */
export function ScrollScaleSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.42"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 24,
    mass: 0.45,
  });

  const y = useTransform(smoothProgress, [0, 1], [64, 0]);
  const scale = useTransform(smoothProgress, [0, 1], [0.92, 1]);
  const rotateX = useTransform(smoothProgress, [0, 1], [6, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.25, 1], [0.15, 0.85, 1]);

  return (
    <div ref={ref} style={{ perspective: 1200 }} className={className}>
      <motion.div
        style={{ y, scale, rotateX, opacity, transformStyle: "preserve-3d" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Parallax drift layer for floating UI cards over photography.
 */
export function ParallaxFloat({
  children,
  offset = 24,
  className = "",
}: {
  children: React.ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

/**
 * Masked typography slide-up reveal.
 */
export function MaskedReveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        initial={{ y: "110%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{
          duration: 0.6,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="block"
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Ambient violet spotlight orb with scroll parallax.
 */
export function ScrollParallaxGlow({
  className = "",
  intensity = "normal",
}: {
  className?: string;
  intensity?: "subtle" | "normal";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-55, 55]);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <motion.div
        style={{ y }}
        className={`mx-auto rounded-full blur-[130px] ${
          intensity === "subtle"
            ? "w-[520px] h-[260px] dark:bg-violet-500/10 bg-violet-500/6"
            : "w-[720px] h-[340px] dark:bg-violet-500/14 bg-violet-500/8"
        }`}
      />
    </div>
  );
}

/**
 * Interactive cursor-tracking spotlight card container.
 */
export function SpotlightCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const [pos, setPos] = useState({ x: 0, y: 0, visible: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      visible: true,
    });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((p) => ({ ...p, visible: false }))}
      className={`relative overflow-hidden ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.visible ? 1 : 0,
          background: `radial-gradient(280px circle at ${pos.x}px ${pos.y}px, rgba(139, 92, 246, 0.14), transparent 70%)`,
        }}
      />
      {children}
    </div>
  );
}

/**
 * Scroll-linked Hero exit transition — scales and lifts hero copy smoothly
 * as the user scrolls down into the PhotoTunnel.
 */
export function HeroScrollStage({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });
  const y = useTransform(smooth, [0, 1], [0, -48]);
  const scale = useTransform(smooth, [0, 1], [1, 0.94]);
  const opacity = useTransform(smooth, [0, 0.85], [1, 0.2]);

  return (
    <motion.div ref={ref} style={{ y, scale, opacity }} className={className}>
      {children}
    </motion.div>
  );
}

/**
 * Scroll-velocity-reactive horizontal kinetic strip — accelerates & reacts
 * dynamically to scroll speed.
 */
export function ScrollVelocityStrip({
  items,
  baseVelocity = -28,
}: {
  items: string[];
  baseVelocity?: number;
}) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 4], {
    clamp: false,
  });

  const directionFactor = useRef(1);

  useAnimationFrame((_, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    const vf = velocityFactor.get();
    if (vf < 0) {
      directionFactor.current = -1;
    } else if (vf > 0) {
      directionFactor.current = 1;
    }
    moveBy += directionFactor.current * moveBy * Math.abs(vf);

    let next = baseX.get() + moveBy;
    if (next <= -50) next += 50;
    if (next >= 0) next -= 50;
    baseX.set(next);
  });

  const x = useTransform(baseX, (v) => `${v}%`);
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full overflow-hidden py-4 border-y dark:border-zinc-800/70 border-[#e2e8f0] dark:bg-[#0b0b0e] bg-[#f8fafc] select-none">
      <motion.div
        style={{ x }}
        className="flex items-center gap-8 whitespace-nowrap will-change-transform"
      >
        {repeated.map((label, i) => (
          <span
            key={`${label}-${i}`}
            className="inline-flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-wide uppercase dark:text-zinc-400 text-[#64748b]"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500/80" />
            {label}
          </span>
        ))}
      </motion.div>
    </div>
  );
}
