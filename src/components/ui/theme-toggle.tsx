"use client";

import React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "@/context/theme-context";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  className?: string;
  /** compact = icon-only pill; full = icon + label */
  variant?: "compact" | "full";
}

export function ThemeToggle({
  className,
  variant = "compact",
}: ThemeToggleProps) {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className={cn(
        "relative inline-flex items-center gap-2 rounded-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500",
        variant === "compact"
          ? "p-2 dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-800/60 text-[#475569] hover:text-[#0f172a] hover:bg-[#f1f5f9]"
          : "px-3 py-2 text-sm font-medium dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-800/60 text-[#475569] hover:text-[#0f172a] hover:bg-[#f1f5f9]",
        className,
      )}
    >
      <div className="relative w-4 h-4">
        {/* Sun icon for light mode trigger */}
        <Sun
          className={cn(
            "absolute inset-0 w-4 h-4 transition-all duration-300",
            isDark
              ? "opacity-100 rotate-0 scale-100"
              : "opacity-0 rotate-90 scale-75",
          )}
        />
        {/* Moon icon for dark mode trigger */}
        <Moon
          className={cn(
            "absolute inset-0 w-4 h-4 transition-all duration-300",
            isDark
              ? "opacity-0 -rotate-90 scale-75"
              : "opacity-100 rotate-0 scale-100",
          )}
        />
      </div>
      {variant === "full" && <span>{isDark ? "Light mode" : "Dark mode"}</span>}
    </button>
  );
}
