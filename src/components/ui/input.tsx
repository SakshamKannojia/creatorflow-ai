"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", label, error, hint, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-medium dark:text-zinc-300 text-[#475569] tracking-wide"
          >
            {label}
          </label>
        )}
        <div className="relative">
          <input
            id={inputId}
            type={type}
            ref={ref}
            className={cn(
              "w-full rounded-xl dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500 bg-white px-3.5 py-2.5 text-sm text-[#0f172a] placeholder:text-[#64748b]",
              "border dark:border-zinc-800 border-[#cbd5e1] transition-all duration-200",
              "focus:outline-none focus:border-[#6d28d9] focus:ring-1 focus:ring-[#6d28d9]/30 dark:focus:border-violet-500 dark:focus:ring-violet-500/20",
              "disabled:cursor-not-allowed disabled:opacity-50",
              error && "border-rose-400 focus:border-rose-400 focus:ring-rose-400/30",
              className
            )}
            {...props}
          />
        </div>
        {error && (
          <p className="text-xs text-rose-600 font-medium">{error}</p>
        )}
        {hint && !error && (
          <p className="text-xs dark:text-zinc-400 text-[#64748b]">{hint}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
