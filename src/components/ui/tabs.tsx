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
        "flex items-center gap-1.5 p-1 dark:bg-slate-900/80 dark:border-slate-800 bg-[#f5efe6] border border-[#e8dece] rounded-xl overflow-x-auto",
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
              "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150 whitespace-nowrap select-none",
              isActive
                ? "dark:bg-amber-600 dark:text-white bg-amber-600 text-white shadow-sm font-semibold"
                : "dark:text-slate-400 dark:hover:text-slate-100 dark:hover:bg-slate-800/60 text-[#6b5744] hover:text-[#1c1611] hover:bg-[#ede5d8]",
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
                    : "dark:bg-slate-800 dark:text-slate-300 bg-[#e8dece] text-[#6b5744]",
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
