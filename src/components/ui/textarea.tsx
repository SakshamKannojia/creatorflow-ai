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
            className="block text-xs font-medium dark:text-slate-300 text-[#6b5744] tracking-wide"
          >
            {label}
          </label>
        )}
        <textarea
          id={textareaId}
          ref={ref}
          rows={rows}
          className={cn(
            "w-full rounded-xl dark:bg-slate-900/80 dark:text-slate-100 dark:placeholder:text-slate-500 bg-white px-3.5 py-2.5 text-sm text-[#1c1611] placeholder:text-[#9c836a]",
            "border dark:border-slate-800 border-[#d8cdb8] transition-all duration-200",
            "focus:outline-none focus:border-[#7c5533] focus:ring-1 focus:ring-[#7c5533]/30 dark:focus:border-amber-500 dark:focus:ring-amber-500/20",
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
          <p className="text-xs dark:text-slate-400 text-[#9c836a]">{hint}</p>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
