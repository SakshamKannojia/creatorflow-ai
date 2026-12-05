"use client";

import React, { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "subtle";
  size?: "sm" | "md" | "lg" | "icon";
  isLoading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      disabled,
      children,
      ...props
    },
    ref,
  ) => {
    const baseStyles =
      "relative inline-flex items-center justify-center font-medium transition-all duration-200 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#09090b] focus-visible:ring-offset-[#fafafc] disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

    const variants = {
      primary:
        "bg-violet-600 hover:bg-violet-500 text-white border border-transparent shadow-sm shadow-violet-600/20 dark:bg-violet-600 dark:hover:bg-violet-500",
      secondary:
        "dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-200 dark:border-zinc-700 bg-[#0f172a] hover:bg-[#1e293b] text-[#e2e8f0] border border-[#334155] shadow-sm",
      outline:
        "bg-transparent dark:hover:bg-zinc-800/60 dark:text-zinc-300 dark:border-zinc-700 dark:hover:border-zinc-600 hover:bg-[#f1f5f9] text-[#475569] border border-[#cbd5e1] hover:border-[#94a3b8]",
      ghost:
        "bg-transparent dark:hover:bg-zinc-800/60 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-[#f1f5f9] text-[#475569] hover:text-[#0f172a]",
      danger:
        "dark:bg-rose-950/40 dark:hover:bg-rose-950/60 dark:text-rose-400 dark:border-rose-500/30 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200",
      subtle:
        "dark:bg-zinc-800/60 dark:hover:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700/60 bg-[#f1f5f9] hover:bg-[#e2e8f0] text-[#475569] border border-[#cbd5e1]",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs rounded-lg gap-1.5",
      md: "h-10 px-4 text-sm rounded-xl gap-2",
      lg: "h-12 px-6 text-base rounded-xl gap-2.5 font-medium",
      icon: "h-9 w-9 rounded-xl p-0",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading && <Loader2 className="w-4 h-4 animate-spin shrink-0" />}
        {children}
      </button>
    );
  },
);

Button.displayName = "Button";
