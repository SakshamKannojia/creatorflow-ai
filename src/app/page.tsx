"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

import {
  Sparkles,
  ArrowRight,
  Play,
  Layers,
  Menu,
  X,
  ChevronDown,
  Cpu,
  Clock,
  Video,
  Dna,
  Share2,
} from "lucide-react";

import Hero3DStudio from "@/components/landing/Hero3DStudio";
import InteractiveWorkflowSimulator from "@/components/landing/InteractiveWorkflowSimulator";
import Bento3DShowcase from "@/components/landing/Bento3DShowcase";
import { ThemeToggle } from "@/components/ui/theme-toggle";

const ROTATING_WORDS = [
  "content operations.",
  "video retention.",
  "script blueprints.",
  "creative pipelines.",
];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [scrolled, setScrolled] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });

    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2800);

    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(interval);
    };
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen dark:bg-[#090d16] bg-[#faf8f5] flex items-center justify-center">
        <div className="w-5 h-5 border-[1.5px] border-amber-200 border-t-amber-600 rounded-full animate-spin" />
      </div>
    );
  }

  const faqs = [
    {
      q: "How does CreatorFlow's Content DNA differ from generic AI copywriters?",
      a: "Generic AI chatbots output repetitive, robotic copy identical across every user. CreatorFlow's Content DNA extracts your exact sentence cadence, vocabulary rules, banned clichés, and storytelling structure — ensuring every generated script sounds indistinguishable from your own writing.",
    },
    {
      q: "Can I export directly into my production and editing workflows?",
      a: "Yes. Export scripts, visual blueprints, and shot lists directly to Notion, Markdown, Google Docs, or copy them formatted with one click for recording and teleprompter apps.",
    },
    {
      q: "What video formats are supported?",
      a: "CreatorFlow is built for Instagram and YouTube: Reels, Carousels, Shorts, and Longform blueprints with B-roll cues and chapter breakdowns.",
    },
    {
      q: "How does the hook engine structure opening lines?",
      a: "It formats your opening 0–3 seconds using proven retention structures: curiosity gaps, contrarian statements, and pattern interrupts — all tailored to video delivery.",
    },
    {
      q: "Is there a free tier?",
      a: "Yes. Sign up and start generating right away, no credit card needed. You get instant access to the Script Generator, Content DNA calibration, and production pipeline.",
    },
  ];

  const workflowSteps = [
    {
      step: "01",
      title: "Calibrate Your Content DNA",
      desc: "Tell CreatorFlow how you write — your sentence cadence, the words you avoid, your storytelling rhythm. Once it knows your style, every script sounds like you, not a bot.",
      icon: <Dna className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      tag: "Voice Alignment",
    },
    {
      step: "02",
      title: "Generate Scripts & Shot Plans",
      desc: "Drop in your idea and get back a complete script with a strong opening hook, natural pacing cues, and a camera plan you can actually shoot from.",
      icon: <Video className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      tag: "Production Blueprint",
    },
    {
      step: "03",
      title: "Record, Export, and Move On",
      desc: "Read your script with the built-in teleprompter and send everything — script, shot list, calendar slot — straight to Notion or Docs when you're done.",
      icon: <Share2 className="w-5 h-5 text-amber-600 dark:text-amber-400" />,
      tag: "Frictionless Delivery",
    },
  ];

  return (
    <div className="min-h-screen dark:bg-[#0d1117] dark:text-[#e2e8f0] bg-[#faf8f5] text-[#1c1611] font-sans selection:bg-amber-200 selection:text-amber-900 dark:selection:bg-amber-950 dark:selection:text-amber-200 overflow-x-hidden transition-colors duration-200">
      {/* ── NAV ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
          scrolled
            ? "dark:bg-[#0d1117]/95 dark:border-slate-800/80 dark:shadow-[0_4px_20px_rgba(0,0,0,0.5)] bg-[#faf8f5]/95 backdrop-blur-md border-b border-[#e8dece] shadow-[0_1px_10px_rgba(162,100,40,0.06)]"
            : "dark:bg-[#0d1117]/80 bg-[#faf8f5]/80 backdrop-blur-sm"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-15 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-xl bg-amber-600 flex items-center justify-center shadow-md shadow-amber-600/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-sm sm:text-base tracking-tight dark:text-slate-100 text-[#1c1611]">
              CreatorFlow{" "}
              <span className="dark:text-amber-400 text-amber-700 font-semibold">
                AI
              </span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium dark:text-slate-400 text-[#6b5744]">
            <a
              href="#simulator"
              className="dark:hover:text-amber-400 hover:text-amber-700 transition-colors"
            >
              Simulator
            </a>
            <a
              href="#features"
              className="dark:hover:text-amber-400 hover:text-amber-700 transition-colors"
            >
              Features
            </a>
            <a
              href="#workflow"
              className="dark:hover:text-amber-400 hover:text-amber-700 transition-colors"
            >
              How It Works
            </a>
            <a
              href="#faq"
              className="dark:hover:text-amber-400 hover:text-amber-700 transition-colors"
            >
              FAQ
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/login"
              className="text-sm font-medium dark:text-slate-300 dark:hover:text-white text-[#6b5744] hover:text-[#1c1611] transition-colors px-3 py-1.5"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl bg-amber-600 hover:bg-amber-700 text-white transition-all shadow-md shadow-amber-600/20 hover:shadow-lg hover:shadow-amber-600/30 hover:-translate-y-0.5 active:translate-y-0"
            >
              Get started free
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="dark:text-slate-300 text-[#6b5744] p-1.5 rounded-lg border dark:border-slate-800 border-[#e8dece]"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden dark:border-slate-800 dark:bg-[#0d1117] border-t border-[#e8dece] bg-[#faf8f5] px-6 py-5 shadow-lg"
            >
              <div className="flex flex-col gap-2.5 text-sm dark:text-slate-300 text-[#6b5744] font-medium">
                <a
                  href="#simulator"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 dark:hover:text-amber-400 hover:text-amber-700"
                >
                  Simulator
                </a>
                <a
                  href="#features"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 dark:hover:text-amber-400 hover:text-amber-700"
                >
                  Features
                </a>
                <a
                  href="#workflow"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 dark:hover:text-amber-400 hover:text-amber-700"
                >
                  How It Works
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 dark:hover:text-amber-400 hover:text-amber-700"
                >
                  FAQ
                </a>
              </div>
              <div className="pt-4 dark:border-slate-800 border-t border-[#e8dece] flex flex-col gap-2.5 mt-3">
                <Link
                  href="/login"
                  className="w-full text-center py-2.5 rounded-xl dark:border-slate-700 dark:text-slate-200 dark:bg-slate-800/80 border border-[#e8dece] text-[#6b5744] text-sm font-semibold bg-white"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="w-full text-center py-2.5 rounded-xl bg-amber-600 text-white text-sm font-semibold"
                >
                  Get started free
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ── HERO ── */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 px-6 overflow-hidden dark:bg-[#0d1117]">
        <div className="max-w-4xl mx-auto text-center space-y-7 relative z-10">
          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-[-0.03em] dark:text-white text-[#1c1611] leading-[1.08]">
            Standardize your
            <br />
            <span className="relative inline-block min-w-[280px] sm:min-w-[420px] text-amber-600 dark:text-amber-400">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="inline-block"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          {/* Subtext */}
          <p className="text-base sm:text-lg dark:text-slate-300 text-[#6b5744] max-w-2xl mx-auto leading-relaxed">
            Stop letting scattered notes slow down your uploads. Turn raw ideas
            into structured, ready-to-shoot video scripts built for Instagram
            Reels, YouTube Shorts, and Longform.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-2">
            <Link
              href="/signup"
              className="w-full sm:w-auto px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold rounded-xl transition-all shadow-lg shadow-amber-600/25 hover:shadow-xl hover:shadow-amber-600/35 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
            >
              Start for free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="#simulator"
              className="w-full sm:w-auto px-6 py-3 dark:bg-slate-800/90 dark:hover:bg-slate-700 dark:text-slate-200 dark:border-slate-700 bg-white hover:bg-amber-50/60 text-[#4a3525] text-sm font-semibold rounded-xl border border-[#e8dece] transition-all flex items-center justify-center gap-2 shadow-sm hover:-translate-y-0.5 active:translate-y-0"
            >
              <Play className="w-4 h-4 text-amber-600 fill-amber-600" />
              See it in action
            </a>
          </div>
        </div>

        {/* Studio Preview */}
        <div className="relative z-10">
          <Hero3DStudio />
        </div>
      </section>

      {/* ── SIMULATOR ── */}
      <section
        id="simulator"
        className="py-20 px-6 dark:bg-slate-950/40 dark:border-t dark:border-slate-800 bg-white border-t border-[#e8dece]"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full dark:bg-amber-950/50 dark:border-amber-800/50 dark:text-amber-300 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
              <Cpu className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              Try it live
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] dark:text-white text-[#1c1611]">
              See what it actually produces.
            </h2>
            <p className="dark:text-slate-400 text-[#6b5744] text-sm sm:text-base leading-relaxed">
              Pick a creator type and watch CreatorFlow turn a rough idea into a
              hook, a shot list, and a calendar slot — in seconds.
            </p>
          </div>
          <InteractiveWorkflowSimulator />
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section
        id="features"
        className="py-20 px-6 dark:bg-[#0d1117] dark:border-t dark:border-slate-800 bg-[#faf8f5] border-t border-[#e8dece]"
      >
        <div className="max-w-6xl mx-auto space-y-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full dark:bg-slate-800 dark:border-slate-700 dark:text-amber-400 bg-amber-100 text-amber-900 border border-amber-200 text-xs font-semibold">
              <Layers className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              What&apos;s inside
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] dark:text-white text-[#1c1611]">
              Everything you need to go from idea to upload.
            </h2>
            <p className="dark:text-slate-400 text-[#6b5744] text-sm sm:text-base leading-relaxed">
              No more bouncing between Notion, ChatGPT, and a notes app.
              CreatorFlow puts the whole pipeline in one place.
            </p>
          </div>
          <Bento3DShowcase />
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section
        id="workflow"
        className="py-20 px-6 dark:bg-slate-950/60 dark:border-t dark:border-slate-800 bg-white border-t border-[#e8dece]"
      >
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full dark:bg-amber-950/50 dark:border-amber-800/50 dark:text-amber-300 bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
              <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              Three steps
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] dark:text-white text-[#1c1611]">
              From idea to ready-to-shoot in minutes.
            </h2>
            <p className="dark:text-slate-400 text-[#6b5744] text-sm sm:text-base leading-relaxed">
              A simple, repeatable process that replaces the chaos of scattered
              notes with something you can actually rely on.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {workflowSteps.map((ws) => (
              <div
                key={ws.step}
                className="p-7 rounded-2xl dark:bg-slate-900 dark:border-slate-800 bg-[#faf8f5] border border-[#e8dece] shadow-sm flex flex-col space-y-4 hover:-translate-y-1 transition-transform"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-black text-amber-600 dark:text-amber-400 px-2.5 py-1 rounded-lg dark:bg-amber-950/50 bg-amber-100 border border-amber-200">
                    {ws.step}
                  </span>
                  <span className="text-[11px] font-semibold dark:text-slate-500 text-[#b09a88]">
                    {ws.tag}
                  </span>
                </div>
                <div className="w-10 h-10 rounded-xl dark:bg-slate-800 bg-white border dark:border-slate-700 border-[#e8dece] flex items-center justify-center">
                  {ws.icon}
                </div>
                <h3 className="text-lg font-bold dark:text-white text-[#1c1611] tracking-tight">
                  {ws.title}
                </h3>
                <p className="text-xs sm:text-sm dark:text-slate-400 text-[#6b5744] leading-relaxed">
                  {ws.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section
        id="faq"
        className="py-20 px-6 dark:border-t dark:border-slate-800 dark:bg-[#0d1117] border-t border-[#e8dece] bg-[#faf8f5]"
      >
        <div className="max-w-3xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] dark:text-white text-[#1c1611]">
              Things people usually ask.
            </h2>
            <p className="dark:text-slate-400 text-[#6b5744] text-sm sm:text-base">
              If you don&apos;t see your question here, just reach out.
            </p>
          </div>

          <div className="divide-y dark:divide-slate-800 divide-[#e8dece]">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full py-5 text-left flex items-center justify-between gap-4 group"
                  >
                    <span className="text-sm sm:text-base font-semibold dark:text-slate-200 dark:group-hover:text-amber-400 text-[#1c1611] group-hover:text-amber-700 transition-colors">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${
                        isOpen
                          ? "rotate-180 text-amber-600 dark:text-amber-400"
                          : "dark:text-slate-600 text-[#c4b09a]"
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="pb-5 text-sm dark:text-slate-400 text-[#6b5744] leading-relaxed"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 sm:py-32 px-6 dark:bg-slate-900 bg-[#1c1611]">
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] text-[#faf8f5] dark:text-white leading-tight">
            Ready to stop winging it?
          </h2>
          <p className="text-[#c4b49a] dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Your best ideas deserve more than a notes app. Get a free workspace
            and start publishing with a process that actually works.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/signup"
              className="w-full sm:w-auto px-7 py-3.5 bg-amber-600 hover:bg-amber-700 text-white font-bold text-sm rounded-xl transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
            >
              Start for free
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="w-full sm:w-auto px-7 py-3.5 dark:text-slate-400 text-[#c4b49a] font-semibold text-sm transition-colors hover:text-white dark:hover:text-white flex items-center justify-center"
            >
              Already have an account →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="dark:bg-slate-950 bg-[#140f0c] border-t dark:border-slate-800/80 border-[#2e2416] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-xs dark:text-slate-500 text-[#8c745f]">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded-lg bg-amber-600 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold dark:text-slate-300 text-[#d4bea0] text-sm">
              CreatorFlow AI
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 font-medium">
            <a
              href="#simulator"
              className="dark:hover:text-amber-400 hover:text-amber-200 transition-colors"
            >
              Simulator
            </a>
            <a
              href="#features"
              className="dark:hover:text-amber-400 hover:text-amber-200 transition-colors"
            >
              Features
            </a>
            <a
              href="#workflow"
              className="dark:hover:text-amber-400 hover:text-amber-200 transition-colors"
            >
              How It Works
            </a>
            <a
              href="#faq"
              className="dark:hover:text-amber-400 hover:text-amber-200 transition-colors"
            >
              FAQ
            </a>
            <Link
              href="/privacy"
              className="dark:hover:text-amber-400 hover:text-amber-200 transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="dark:hover:text-amber-400 hover:text-amber-200 transition-colors"
            >
              Terms
            </Link>
          </div>

          <span>© {new Date().getFullYear()} CreatorFlow AI</span>
        </div>
      </footer>
    </div>
  );
}
