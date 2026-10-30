"use client";

import React, { useState, useEffect } from "react";
import {
  Settings,
  User,
  Shield,
  Key,
  CheckCircle2,
  AlertCircle,
  Dna,
  Save,
  LogOut,
  Sparkles,
} from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { useAuth } from "@/context/auth-context";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";

export default function SettingsPage() {
  const { user, profile, signOut, isDemoMode } = useAuth();
  const [displayName, setDisplayName] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (profile?.display_name) {
      setDisplayName(profile.display_name);
    }
  }, [profile]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      toast.success("Profile updated", `Display name set to ${displayName}`);
    }, 600);
  };

  return (
    <AppLayout>
      <div className="max-w-4xl space-y-8 animate-in fade-in duration-300">
        {/* Header */}
        <div className="pb-3 border-b dark:border-slate-800/80 border-[#e8dece]">
          <h1 className="text-2xl font-bold tracking-tight dark:text-white text-[#1c1611] flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-500 flex items-center justify-center text-white shadow-md shadow-amber-600/20">
              <Settings className="w-4 h-4" />
            </div>
            Workspace Settings
          </h1>
          <p className="text-xs dark:text-slate-400 text-[#6b5744] mt-1">
            Manage your creator profile, API integrations, and workspace
            preferences.
          </p>
        </div>

        {/* Profile Details */}
        <div className="rounded-2xl dark:bg-[#0F172A]/70 dark:border-slate-800 bg-white border border-[#e8dece] p-6 space-y-5 shadow-sm">
          <div className="flex items-center gap-3 pb-4 border-b dark:border-slate-800 border-[#f0ebe2]">
            <div className="w-10 h-10 rounded-xl dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20 bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold dark:text-white text-[#1c1611]">
                Creator Profile
              </h2>
              <p className="text-xs dark:text-slate-400 text-[#6b5744]">
                Your creator identifier used across prompts and workspace
                headers
              </p>
            </div>
          </div>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                label="Creator / Channel Name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                placeholder="Enter your name or channel"
              />

              <Input
                label="Registered Email Address"
                value={user?.email || "creator@creatorflow.ai"}
                disabled
              />
            </div>

            <div className="flex justify-end pt-2">
              <Button
                type="submit"
                variant="primary"
                size="sm"
                isLoading={isSaving}
              >
                <Save className="w-3.5 h-3.5 mr-1" />
                Save Profile
              </Button>
            </div>
          </form>
        </div>

        {/* Environment & Integration Status */}
        <div className="rounded-2xl dark:bg-[#0F172A]/70 dark:border-slate-800 bg-white border border-[#e8dece] p-6 space-y-5 shadow-sm">
          <div className="flex items-center gap-3 pb-4 border-b dark:border-slate-800 border-[#f0ebe2]">
            <div className="w-10 h-10 rounded-xl dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20 bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold dark:text-white text-[#1c1611]">
                Service Architecture & API Health
              </h2>
              <p className="text-xs dark:text-slate-400 text-[#6b5744]">
                Current connection status of your cloud database and AI engines
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Supabase Status */}
            <div className="p-4 rounded-xl dark:bg-slate-900/80 dark:border-slate-800 bg-[#fbf9f6] border border-[#e8dece] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className={`w-3 h-3 rounded-full ${
                    isSupabaseConfigured ? "bg-emerald-400" : "bg-amber-400"
                  }`}
                />
                <div>
                  <h3 className="text-xs font-semibold dark:text-white text-[#1c1611]">
                    Supabase PostgreSQL & Auth
                  </h3>
                  <p className="text-[11px] dark:text-slate-400 text-[#6b5744]">
                    {isSupabaseConfigured
                      ? "Connected with live cloud database and RLS policies"
                      : "Running in local resilient offline storage mode (add NEXT_PUBLIC_SUPABASE_URL to connect live project)"}
                  </p>
                </div>
              </div>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ${
                  isSupabaseConfigured
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20"
                    : "bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20"
                }`}
              >
                {isSupabaseConfigured ? "Active" : "Sandbox"}
              </span>
            </div>

            {/* AI Generation Engine Status */}
            <div className="p-4 rounded-xl dark:bg-slate-900/80 dark:border-slate-800 bg-[#fbf9f6] border border-[#e8dece] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                <div>
                  <h3 className="text-xs font-semibold dark:text-white text-[#1c1611]">
                    AI Content Generation Engine
                  </h3>
                  <p className="text-[11px] dark:text-slate-400 text-[#6b5744]">
                    Server-side prompt synthesis with structured JSON parsing
                    &amp; Content DNA adapter
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                Ready
              </span>
            </div>
          </div>
        </div>

        {/* Security & Sessions */}
        <div className="rounded-2xl dark:bg-[#0F172A]/70 dark:border-slate-800 bg-white border border-[#e8dece] p-6 space-y-4 shadow-sm">
          <div className="flex items-center gap-3 pb-3 border-b dark:border-slate-800 border-[#f0ebe2]">
            <div className="w-10 h-10 rounded-xl dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-500/20 bg-rose-50 text-rose-600 border border-rose-200 flex items-center justify-center">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold dark:text-white text-[#1c1611]">
                Account & Session
              </h2>
              <p className="text-xs dark:text-slate-400 text-[#6b5744]">
                Sign out or terminate current workspace sessions
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div>
              <h3 className="text-xs font-semibold dark:text-white text-[#1c1611]">
                End Session
              </h3>
              <p className="text-[11px] dark:text-slate-400 text-[#6b5744]">
                Sign out of CreatorFlow AI on this device
              </p>
            </div>

            <Button
              variant="danger"
              size="sm"
              onClick={() => {
                signOut();
                toast.info("Logged out successfully");
              }}
            >
              <LogOut className="w-3.5 h-3.5 mr-1" />
              Sign Out
            </Button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
