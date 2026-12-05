"use client";

import React from "react";
import { motion } from "framer-motion";

/**
 * Global Next.js App Router route transition wrapper.
 * Remounts on every page navigation so switching between any two routes
 * renders a crisp top sweep beam and smooth unblur-scale entrance.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Top brand violet route sweep indicator */}
      <motion.div
        aria-hidden
        initial={{ scaleX: 0, opacity: 0.95 }}
        animate={{ scaleX: 1, opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: "left center" }}
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[90] bg-violet-500 shadow-[0_0_14px_rgba(139,92,246,0.85)] pointer-events-none"
      />

      {/* Page transition entrance */}
      <motion.div
        initial={{ opacity: 0, y: 18, scale: 0.988, filter: "blur(8px)" }}
        animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
        className="min-h-screen w-full"
      >
        {children}
      </motion.div>
    </>
  );
}
