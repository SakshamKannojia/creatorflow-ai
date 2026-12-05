"use client";

import React, { forwardRef } from "react";
import { cn } from "@/lib/utils";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, hint, id, rows = 4, ...props }, ref) => {
    const textareaId =
      id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-xs font-medium dark:text-zinc-300 text-[#475569] tracking-wide"
          >
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          rows={rows}
          className={cn(
            "w-full rounded-xl dark:bg-zinc-900/80 dark:text-zinc-100 dark:placeholder:text-zinc-500 bg-white px-3.5 py-2.5 text-sm text-[#0f172a] placeholder:text-[#64748b]",
            "border dark:border-zinc-800 border-[#cbd5e1] transition-all duration-200",
            "focus:outline-none focus:border-[#6d28d9] focus:ring-1 focus:ring-[#6d28d9]/30 dark:focus:border-violet-500 dark:focus:ring-violet-500/20",
            "disabled:cursor-not-allowed disabled:opacity-50 resize-y",
            error &&
              "border-rose-400 dark:border-rose-500 focus:border-rose-400 focus:ring-rose-400/30",
            className,
          )}
          {...props}
        />
        {error && (
          <p className="text-xs text-rose-600 dark:text-rose-400 font-medium">
            {error}
          </p>
        )}
        {hint && !error && (
          <p className="text-xs dark:text-zinc-400 text-[#64748b]">{hint}</p>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
