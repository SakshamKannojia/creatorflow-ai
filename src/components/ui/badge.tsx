import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?:
    | "default"
    | "secondary"
    | "outline"
    | "success"
    | "warning"
    | "danger"
    | "purple"
    | "platform";
  platform?: "Instagram" | "LinkedIn" | "YouTube" | "X" | string;
}

export function Badge({
  className,
  variant = "default",
  platform,
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default:
      "dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30 bg-amber-50 text-amber-800 border-amber-200",
    secondary:
      "dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700 bg-[#f5efe6] text-[#6b5744] border-[#e8dece]",
    outline:
      "dark:border-slate-700 dark:text-slate-400 bg-transparent text-[#8c6a47] border-[#d8cdb8]",
    success:
      "dark:bg-emerald-500/15 dark:text-emerald-300 dark:border-emerald-500/30 bg-emerald-50 text-emerald-800 border-emerald-200",
    warning:
      "dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30 bg-amber-50 text-amber-800 border-amber-200",
    danger:
      "dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30 bg-rose-50 text-rose-700 border-rose-200",
    purple:
      "dark:bg-violet-500/15 dark:text-violet-300 dark:border-violet-500/30 bg-violet-50 text-violet-800 border-violet-200",
    platform:
      "dark:bg-slate-800/80 dark:text-slate-200 dark:border-slate-700 bg-[#f5efe6] text-[#1c1611] border-[#e8dece]",
  };

  const platformColors: Record<string, string> = {
    Instagram:
      "dark:bg-pink-500/15 dark:text-pink-300 dark:border-pink-500/30 bg-pink-50 text-pink-700 border-pink-200",
    LinkedIn:
      "dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-500/30 bg-sky-50 text-sky-700 border-sky-200",
    YouTube:
      "dark:bg-red-500/15 dark:text-red-300 dark:border-red-500/30 bg-red-50 text-red-700 border-red-200",
    X: "dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 bg-[#f5efe6] text-[#1c1611] border-[#e8dece]",
  };

  const chosenStyle =
    variant === "platform" && platform && platformColors[platform]
      ? platformColors[platform]
      : variants[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border transition-colors",
        chosenStyle,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
