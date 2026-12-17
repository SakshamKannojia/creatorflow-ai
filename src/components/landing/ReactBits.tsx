"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * React Bits-style word-by-word BlurText reveal.
 */
export function BlurText({
  text,
  className = "",
  delay = 0.04,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={`inline-flex flex-wrap justify-center gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{
            duration: 0.45,
            delay: idx * delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}

/**
 * React Bits-style ShinyText metallic sweep.
 */
export function ShinyText({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-block bg-clip-text text-transparent bg-[length:220%_100%] bg-[linear-gradient(110deg,#64748b_35%,#0f172a_50%,#64748b_65%)] dark:bg-[linear-gradient(110deg,#a1a1aa_35%,#ffffff_50%,#a1a1aa_65%)] animate-[shiny-sweep_4.5s_linear_infinite] ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * React Bits-style Magnet wrapper — subtle cursor pull on interactive elements.
 */
export function Magnet({
  children,
  strength = 0.25,
  className = "",
}: {
  children: React.ReactNode;
  strength?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - cx) * strength,
      y: (e.clientY - cy) * strength,
    });
  };

  const handleMouseLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 280, damping: 18, mass: 0.4 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/**
 * React Bits-style StarBorder — subtle traveling light beam along a container's border.
 */
export function StarBorder({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative inline-flex p-[1.5px] rounded-xl overflow-hidden ${className}`}
    >
      <motion.div
        aria-hidden
        animate={{ rotate: 360 }}
        transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
        style={{
          background:
            "conic-gradient(from 0deg, transparent 0deg, transparent 280deg, rgba(167,139,250,0.9) 320deg, rgba(255,255,255,0.8) 340deg, transparent 360deg)",
        }}
        className="pointer-events-none absolute -inset-[120%]"
      />
      <div className="relative z-10 w-full rounded-[10.5px]">{children}</div>
    </div>
  );
}

/**
 * Subtle pointer-following ambient aura across the viewport.
 */
export function CursorSpotlight() {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const sx = useSpring(x, { stiffness: 180, damping: 28 });
  const sy = useSpring(y, { stiffness: 180, damping: 28 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX - 240);
      y.set(e.clientY - 240);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 w-[480px] h-[480px] rounded-full dark:bg-violet-500/[0.06] bg-violet-500/[0.035] blur-[90px] z-30 will-change-transform"
    />
  );
}
