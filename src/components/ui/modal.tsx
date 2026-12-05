"use client";

import React, { useEffect } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "2xl";
}

export function Modal({
  isOpen,
  onClose,
  title,
  description,
  children,
  className,
  size = "md",
}: ModalProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-3xl",
    "2xl": "max-w-4xl",
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 dark:bg-[#09090b]/70 bg-[#0f172a]/40 backdrop-blur-sm transition-opacity animate-in fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Content */}
      <div
        className={cn(
          "relative w-full rounded-2xl dark:bg-[#121215] dark:border-zinc-800/80 bg-white border border-[#e2e8f0] dark:shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] shadow-[0_24px_60px_-20px_rgba(107,66,38,0.18)] p-6 z-10 overflow-hidden dark:text-zinc-100 text-[#0f172a] max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-150",
          sizeClasses[size],
          className,
        )}
      >
        <div className="flex items-center justify-between pb-3 border-b dark:border-zinc-800 border-[#f1f5f9] shrink-0">
          <div>
            {title && (
              <h2 className="text-lg font-semibold dark:text-white text-[#0f172a] tracking-tight">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-xs dark:text-zinc-400 text-[#64748b] mt-0.5">
                {description}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-800 text-[#64748b] hover:text-[#0f172a] hover:bg-[#f1f5f9] transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}
