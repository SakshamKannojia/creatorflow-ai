"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Wand2,
  FolderKanban,
  CalendarDays,
  Dna,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";
import { toast } from "@/components/ui/toast";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const navItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Generate",
    href: "/generate",
    icon: Wand2,
  },
  {
    name: "Library",
    href: "/library",
    icon: FolderKanban,
  },
  {
    name: "Calendar",
    href: "/calendar",
    icon: CalendarDays,
  },
  {
    name: "Content DNA",
    href: "/content-dna",
    icon: Dna,
    highlight: true,
  },
];

const secondaryNav = [
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, profile, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await signOut();
    toast.info("Signed out", "You have been logged out successfully.");
    router.push("/login");
  };

  const displayName =
    profile?.display_name || user?.email?.split("@")[0] || "Creator";
  const userEmail = user?.email || "creator@creatorflow.ai";

  const renderNavLinks = () => (
    <div className="flex flex-col flex-1 justify-between p-4">
      <div className="space-y-6">
        {/* Brand */}
        <div className="px-2">
          <Link
            href="/dashboard"
            onClick={() => setMobileOpen(false)}
            className="group"
          >
            <Logo size={36} textSize="base" subtext="Creator Workspace" />
          </Link>
        </div>

        {/* Primary Navigation */}
        <nav className="space-y-1">
          <p className="px-3 text-[10px] font-semibold dark:text-stone-400 text-[#64748b] uppercase tracking-wider mb-2">
            Workspace
          </p>
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "relative flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-colors duration-150 group",
                  isActive
                    ? "dark:text-violet-300 text-violet-800 font-semibold"
                    : "dark:text-zinc-400 dark:hover:text-zinc-200 dark:hover:bg-zinc-900/70 text-[#475569] hover:text-[#0f172a] hover:bg-[#f1f5f9]",
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="sidebarActiveNav"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl dark:bg-violet-500/15 dark:border-violet-500/30 bg-violet-50 border border-violet-200 shadow-xs"
                  />
                )}
                <div className="relative z-10 flex items-center gap-3">
                  <Icon
                    className={cn(
                      "w-4 h-4 transition-colors",
                      isActive
                        ? "dark:text-violet-400 text-violet-600"
                        : "dark:text-zinc-400 dark:group-hover:text-zinc-200 text-[#64748b] group-hover:text-[#0f172a]",
                    )}
                  />
                  <span>{item.name}</span>
                </div>
                {item.highlight && !isActive && (
                  <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-violet-400" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Footer Navigation & Profile */}
      <div className="space-y-4 pt-4 border-t dark:border-stone-800/80 border-[#e2e8f0]">
        <nav className="space-y-1">
          {secondaryNav.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium transition-colors",
                  isActive
                    ? "dark:bg-stone-800 dark:text-white bg-[#f1f5f9] text-[#0f172a]"
                    : "dark:text-stone-400 dark:hover:text-stone-200 dark:hover:bg-stone-800/50 text-[#475569] hover:text-[#0f172a] hover:bg-[#f1f5f9]",
                )}
              >
                <Icon className="w-4 h-4 dark:text-stone-400 text-[#64748b]" />
                <span>{item.name}</span>
              </Link>
            );
          })}

          {/* Theme Toggle row */}
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium dark:text-stone-400 text-[#475569]">
            <ThemeToggle variant="full" className="w-full justify-start" />
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm font-medium dark:text-stone-400 dark:hover:text-rose-400 dark:hover:bg-rose-500/10 text-[#475569] hover:text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </nav>

        {/* User Card */}
        <div className="p-2.5 rounded-xl dark:bg-stone-900/90 dark:border-stone-800/80 bg-[#f8fafc] border border-[#e2e8f0] flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg dark:bg-violet-950/60 dark:border-violet-600/30 dark:text-violet-300 bg-violet-100 border border-violet-200 text-violet-700 flex items-center justify-center text-xs font-semibold shrink-0">
              {displayName.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold dark:text-stone-200 text-[#0f172a] truncate">
                {displayName}
              </p>
              <p className="text-[11px] dark:text-stone-400 text-[#64748b] truncate">
                {userEmail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Top Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-40 h-16 dark:bg-[#120d0a]/90 dark:border-stone-800 bg-[#fafafc]/95 border-[#e2e8f0] backdrop-blur-md border-b flex items-center justify-between px-4">
        <Link href="/dashboard">
          <Logo size={28} textSize="sm" />
        </Link>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg dark:text-stone-400 dark:hover:text-white dark:hover:bg-stone-800 text-[#475569] hover:text-[#0f172a] hover:bg-[#f1f5f9]"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile Drawer */}
      <aside
        className={cn(
          "md:hidden fixed inset-y-0 left-0 z-50 w-64 dark:bg-[#16100c] dark:border-stone-800 bg-white border-[#e2e8f0] border-r transition-transform duration-200 flex flex-col pt-4",
          mobileOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        {renderNavLinks()}
      </aside>

      {/* Desktop Permanent Sidebar */}
      <aside className="hidden md:flex flex-col w-64 shrink-0 dark:bg-[#16100c] dark:border-stone-800/80 bg-white border-[#e2e8f0] border-r min-h-screen sticky top-0 h-screen overflow-y-auto">
        {renderNavLinks()}
      </aside>
    </>
  );
}
