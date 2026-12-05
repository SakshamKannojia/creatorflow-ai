"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Sparkles,
  ArrowRight,
  Lock,
  AlertCircle,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";

export default function LoginPage() {
  const router = useRouter();
  const { signIn, enableDemoMode, isConfigured } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email || !password) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await signIn(email, password);
      if (error) {
        setErrorMessage(error);
        toast.error("Sign in failed", error);
      } else {
        toast.success(
          "Welcome back!",
          "Redirecting to your creator workspace...",
        );
        router.push("/dashboard");
      }
    } catch {
      setErrorMessage("An unexpected error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoSignIn = () => {
    enableDemoMode("creator@creatorflow.ai");
    toast.success("Guest Workspace Ready", "Welcome to CreatorFlow AI");
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen dark:bg-[#09090b] bg-[#fafafc] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Theme Toggle */}
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>
      {/* Subtle ambient focus light */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 dark:bg-violet-500/8 bg-violet-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10 px-4">
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center">
          <Link
            href="/"
            className="group mb-4"
          >
            <Logo size={36} textSize="base" />
          </Link>
          <h2 className="text-2xl font-bold tracking-tight dark:text-white text-[#0f172a]">
            Welcome back, Creator
          </h2>
          <p className="mt-1.5 text-xs dark:text-zinc-400 text-[#475569]">
            Sign in to open your writing workspace
          </p>
        </div>

        {/* Card Form */}
        <div className="mt-8 rounded-2xl dark:bg-[#121215]/80 dark:border-zinc-800/80 bg-white border border-[#e2e8f0] backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
          {!isConfigured && (
            <div className="mb-6 p-3 rounded-xl dark:bg-violet-950/30 dark:border-violet-600/30 bg-violet-50 border border-violet-200 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 dark:text-violet-400 text-violet-600 shrink-0 mt-0.5" />
              <div className="text-xs dark:text-violet-200 text-violet-800">
                <span className="font-semibold dark:text-violet-300 text-violet-700">
                  Local Sandbox Mode:
                </span>{" "}
                Supabase credentials not yet detected in environment. You can
                test immediately using any email or one-click Demo Mode.
              </div>
            </div>
          )}

          {errorMessage && (
            <div className="mb-5 p-3 rounded-xl bg-rose-950/40 border border-rose-500/30 flex items-start gap-2 text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Input
                label="Email address"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-xs font-medium dark:text-zinc-300 text-[#475569]">
                  Password
                </label>
              </div>
              <Input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              isLoading={isLoading}
            >
              Sign In to CreatorFlow
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </form>

          {/* Quick Demo Mode Action */}
          <div className="mt-6 pt-5 border-t dark:border-zinc-800/80 border-[#e2e8f0]">
            <Button
              type="button"
              variant="secondary"
              size="md"
              className="w-full text-xs gap-2"
              onClick={handleDemoSignIn}
            >
              <Sparkles className="w-3.5 h-3.5 dark:text-violet-400 text-violet-600" />
              Launch Instant Demo Mode (1-Click)
            </Button>
          </div>

          <div className="mt-6 text-center text-xs dark:text-zinc-400 text-[#475569]">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="font-medium dark:text-violet-400 dark:hover:text-violet-300 text-violet-700 hover:text-violet-600 underline underline-offset-4 transition-colors"
            >
              Create free account
            </Link>
          </div>
        </div>

        {/* Security reassurance */}
        <p className="mt-6 text-center text-[11px] dark:text-zinc-500 text-[#64748b] flex items-center justify-center gap-1.5">
          <Lock className="w-3 h-3" />
          Protected with Row Level Security &amp; Enterprise Encryption
        </p>
      </div>
    </div>
  );
}
