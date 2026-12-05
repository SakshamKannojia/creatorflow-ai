"use client";

import React from "react";
import { cn } from "@/lib/utils";

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  icon?: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  className?: string;
}

export function Tabs({ tabs, activeTab, onChange, className }: TabsProps) {
  return (
    <div
      role="tablist"
      className={cn(
        "flex items-center gap-1.5 p-1 dark:bg-zinc-900/80 dark:border-zinc-800 bg-[#f1f5f9] border border-[#e2e8f0] rounded-xl overflow-x-auto",
        className,
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500",
              isActive
                ? "dark:bg-violet-600 dark:text-white bg-violet-600 text-white shadow-sm font-semibold"
                : "dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800/60 text-[#475569] hover:text-[#0f172a] hover:bg-[#e2e8f0]",
            )}
          >
            {tab.icon && (
              <span className="w-3.5 h-3.5 shrink-0">{tab.icon}</span>
            )}
            <span>{tab.label}</span>
            {typeof tab.count === "number" && (
              <span
                className={cn(
                  "px-1.5 py-0.2 rounded-full text-[10px] font-semibold",
                  isActive
                    ? "bg-white/20 text-white"
                    : "dark:bg-zinc-800 dark:text-zinc-300 bg-[#e2e8f0] text-[#475569]",
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
