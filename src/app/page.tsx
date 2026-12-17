"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

import {
  ArrowRight,
  Play,
  Layers,
  Menu,
  X,
  ChevronDown,
  Feather,
} from "lucide-react";

import {
  HeroStudioVisual,
  PhotoTunnel,
} from "@/components/landing/StudioVisuals";
import InteractiveWorkflowSimulator from "@/components/landing/InteractiveWorkflowSimulator";
import Bento3DShowcase from "@/components/landing/Bento3DShowcase";
import {
  ScrollProgressBar,
  ScrollScaleSection,
  MaskedReveal,
  ScrollParallaxGlow,
  HeroScrollStage,
  ScrollVelocityStrip,
} from "@/components/landing/ScrollMotion";
import {
  BlurText,
  ShinyText,
  Magnet,
  StarBorder,
  CursorSpotlight,
} from "@/components/landing/ReactBits";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Logo } from "@/components/ui/logo";

const ROTATING_WORDS = [
  "on camera.",
  "in your voice.",
  "without the friction.",
  "every single week.",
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
      <div className="min-h-screen dark:bg-[#09090b] bg-[#fafafc] flex items-center justify-center">
        <div className="w-5 h-5 border-[1.5px] border-violet-200 border-t-violet-600 rounded-full animate-spin" />
      </div>
    );
  }

  const faqs = [
    {
      q: "Why doesn't this sound like generic chatbots?",
      a: "CreatorFlow learns your sentence length, phrasing, and words you never say — so drafts sound like your own notes instead of stiff templates.",
    },
    {
      q: "Which video formats does it work best for?",
      a: "Instagram Reels, Carousels, YouTube Shorts, and Longform outlines, complete with simple cutaway reminders.",
    },
    {
      q: "Can I start for free?",
      a: "Yes. Create a free workspace right away, set up your voice profile, and start drafting with no credit card needed.",
    },
  ];

  return (
    <div className="min-h-screen dark:bg-[#09090b] dark:text-zinc-100 bg-[#fafafc] text-[#0f172a] font-sans selection:bg-violet-200 selection:text-violet-950 dark:selection:bg-violet-950 dark:selection:text-violet-200 overflow-x-hidden transition-colors duration-200">
      <ScrollProgressBar />
      <CursorSpotlight />

      {/* ── NAV ── */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 transition-all duration-300"
      >
        <div
          className={`mx-auto transition-all duration-300 flex items-center justify-between ${
            scrolled
              ? "max-w-4xl mt-3 px-5 h-14 rounded-2xl dark:bg-[#0c0c0f]/85 dark:border dark:border-zinc-800/90 dark:shadow-[0_12px_40px_rgba(0,0,0,0.65)] bg-white/85 backdrop-blur-xl border border-[#e2e8f0] shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
              : "max-w-6xl px-2 h-16 bg-transparent"
          }`}
        >
          <Link href="/" className="group">
            <Logo size={32} textSize="base" />
          </Link>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium dark:text-zinc-400 text-[#475569]">
            <a
              href="#simulator"
              className="dark:hover:text-violet-400 hover:text-violet-700 transition-colors"
            >
              Walkthrough
            </a>
            <a
              href="#features"
              className="dark:hover:text-violet-400 hover:text-violet-700 transition-colors"
            >
              Features
            </a>
            <a
              href="#faq"
              className="dark:hover:text-violet-400 hover:text-violet-700 transition-colors"
            >
              FAQ
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/login"
              className="text-sm font-medium dark:text-zinc-300 dark:hover:text-white text-[#475569] hover:text-[#0f172a] transition-colors px-3 py-1.5"
            >
              Sign in
            </Link>
            <Link
              href="/signup"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl bg-violet-600 hover:bg-violet-500 text-white transition-all shadow-md shadow-violet-600/20 hover:shadow-[0_0_24px_rgba(139,92,246,0.45)] hover:-translate-y-0.5 active:translate-y-0"
            >
              Get started free
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="dark:text-zinc-300 text-[#475569] p-1.5 rounded-lg border dark:border-zinc-800 border-[#e2e8f0] cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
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
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="md:hidden dark:border-zinc-800 dark:bg-[#09090b] border-t border-[#e2e8f0] bg-[#fafafc] px-6 py-5 shadow-lg overflow-hidden"
            >
              <div className="flex flex-col gap-2.5 text-sm dark:text-zinc-300 text-[#475569] font-medium">
                <a
                  href="#simulator"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 dark:hover:text-violet-400 hover:text-violet-700"
                >
                  Walkthrough
                </a>
                <a
                  href="#features"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 dark:hover:text-violet-400 hover:text-violet-700"
                >
                  Features
                </a>
                <a
                  href="#faq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1 dark:hover:text-violet-400 hover:text-violet-700"
                >
                  FAQ
                </a>
              </div>
              <div className="pt-4 dark:border-zinc-800 border-t border-[#e2e8f0] flex flex-col gap-2.5 mt-3">
                <Link
                  href="/login"
                  className="w-full text-center py-2.5 rounded-xl dark:border-zinc-800 dark:text-zinc-200 dark:bg-[#121215] border border-[#e2e8f0] text-[#475569] text-sm font-semibold bg-white"
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className="w-full text-center py-2.5 rounded-xl bg-violet-600 text-white text-sm font-semibold"
                >
                  Get started free
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ── HERO ── */}
      <section className="relative pt-32 pb-16 md:pt-40 md:pb-20 px-6 overflow-hidden dark:bg-[#09090b] bg-[#fafafc]">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-grid-pattern bg-grid-masked opacity-90"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[440px] dark:bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(139,92,246,0.22),transparent_75%)] bg-[radial-gradient(ellipse_65%_55%_at_50%_0%,rgba(124,58,237,0.09),transparent_75%)]"
        />
        <ScrollParallaxGlow className="top-10" />

        <HeroScrollStage className="max-w-4xl mx-auto text-center space-y-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full dark:bg-[#121215]/90 dark:border-zinc-800 bg-white border border-[#e2e8f0] text-xs font-medium shadow-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-violet-500" />
            <ShinyText>Built for Reels, Shorts &amp; Longform</ShinyText>
          </motion.div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-black tracking-[-0.03em] dark:text-white text-[#0f172a] leading-[1.08]">
            <MaskedReveal>Write like you talk</MaskedReveal>
            <span className="relative inline-block min-w-[280px] sm:min-w-[440px] text-violet-600 dark:text-violet-400 mt-1">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIndex}
                  initial={{
                    opacity: 0,
                    y: 24,
                    filter: "blur(6px)",
                    scale: 0.96,
                  }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
                  exit={{
                    opacity: 0,
                    y: -24,
                    filter: "blur(6px)",
                    scale: 0.96,
                  }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="text-base sm:text-lg dark:text-zinc-400 text-[#475569] max-w-xl mx-auto leading-relaxed"
          >
            <BlurText
              text="Turn rough voice notes and scattered ideas into ready-to-film video scripts that sound genuinely like you."
              delay={0.03}
            />
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="flex flex-col sm:flex-row items-center justify-center gap-3.5 pt-1"
          >
            <Magnet strength={0.2}>
              <StarBorder>
                <Link
                  href="/signup"
                  className="group w-full sm:w-auto px-6 py-3 bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold rounded-[10.5px] transition-all shadow-sm hover:shadow-[0_0_28px_rgba(139,92,246,0.45)] active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <span>Start writing free</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </StarBorder>
            </Magnet>
            <a
              href="#simulator"
              className="w-full sm:w-auto px-6 py-3 dark:bg-[#121215] dark:hover:bg-[#18181c] dark:text-zinc-200 dark:border-zinc-800 dark:hover:border-violet-500/40 bg-white hover:bg-[#f8fafc] text-[#334155] text-sm font-semibold rounded-xl border border-[#e2e8f0] transition-all flex items-center justify-center gap-2 shadow-xs hover:-translate-y-0.5 active:scale-[0.98]"
            >
              <Play className="w-4 h-4 text-violet-600 dark:text-violet-400 fill-violet-600 dark:fill-violet-400" />
              <ShinyText>See a live walkthrough</ShinyText>
            </a>
          </motion.div>
        </HeroScrollStage>

        {/* Bespoke Animated Studio Visual */}
        <div className="relative z-10">
          <HeroStudioVisual />
        </div>
      </section>

      {/* ── 3D PHOTO TUNNEL ── */}
      <PhotoTunnel />

      {/* ── SCROLL-VELOCITY KINETIC STRIP ── */}
      <ScrollVelocityStrip
        items={[
          "IG Reels",
          "YouTube Shorts",
          "Longform Outlines",
          "Your Voice",
          "Shot Notes",
          "Weekly Calendar",
        ]}
      />

      {/* ── INTERACTIVE WALKTHROUGH ── */}
      <section
        id="simulator"
        className="relative py-20 px-6 dark:bg-[#0d0d10] dark:border-t dark:border-zinc-800/70 bg-white border-t border-[#e2e8f0] overflow-hidden"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-violet-500/45 to-transparent"
        />
        <ScrollScaleSection>
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full dark:bg-[#18181c] dark:border-zinc-800 dark:text-zinc-300 bg-white border border-[#e2e8f0] text-xs font-medium text-[#475569] shadow-xs">
                <Feather className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                Walkthrough
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] dark:text-white text-[#0f172a]">
                <MaskedReveal>From rough note to ready-to-shoot.</MaskedReveal>
              </h2>
            </div>
            <InteractiveWorkflowSimulator />
          </div>
        </ScrollScaleSection>
      </section>

      {/* ── VISUAL CRAFT GRID ── */}
      <section
        id="features"
        className="relative py-20 px-6 dark:bg-[#09090b] dark:border-t dark:border-zinc-800/70 bg-[#fafafc] border-t border-[#e2e8f0] overflow-hidden"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-violet-500/45 to-transparent"
        />
        <ScrollScaleSection>
          <div className="max-w-6xl mx-auto space-y-10">
            <div className="space-y-3 max-w-xl">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full dark:bg-[#18181c] dark:border-zinc-800 dark:text-zinc-300 bg-white border border-[#e2e8f0] text-xs font-medium text-[#475569] shadow-xs">
                <Layers className="w-3.5 h-3.5 text-violet-600 dark:text-violet-400" />
                What&apos;s inside
              </div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] dark:text-white text-[#0f172a]">
                <MaskedReveal>Everything in one calm workspace.</MaskedReveal>
              </h2>
            </div>
            <Bento3DShowcase />
          </div>
        </ScrollScaleSection>
      </section>

      {/* ── FAQ ── */}
      <section
        id="faq"
        className="py-20 px-6 dark:border-t dark:border-zinc-800/70 dark:bg-[#0d0d10] border-t border-[#e2e8f0] bg-white overflow-hidden"
      >
        <ScrollScaleSection>
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] dark:text-white text-[#0f172a] text-center">
              <MaskedReveal>Quick answers.</MaskedReveal>
            </h2>

            <div className="divide-y dark:divide-zinc-800/80 divide-[#e2e8f0]">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{
                      duration: 0.4,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 text-left flex items-center justify-between gap-4 group cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold dark:text-zinc-200 dark:group-hover:text-violet-400 text-[#0f172a] group-hover:text-violet-700 transition-colors">
                        {faq.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${
                          isOpen
                            ? "rotate-180 text-violet-600 dark:text-violet-400"
                            : "dark:text-zinc-500 text-[#94a3b8]"
                        }`}
                      />
                    </button>
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{
                            duration: 0.25,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <div className="pb-5 text-sm dark:text-zinc-400 text-[#475569] leading-relaxed">
                            {faq.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </ScrollScaleSection>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-24 sm:py-28 px-6 dark:bg-[#09090b] dark:border-t dark:border-zinc-800/70 bg-[#0f172a] overflow-hidden">
        <ScrollParallaxGlow intensity="subtle" className="top-10" />
        <ScrollScaleSection>
          <div className="relative z-10 max-w-2xl mx-auto text-center space-y-6">
            <h2 className="text-3xl sm:text-5xl font-black tracking-[-0.03em] text-[#fafafc] dark:text-white leading-tight">
              <MaskedReveal>Ready to film with less friction?</MaskedReveal>
            </h2>
            <p className="text-[#94a3b8] dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
              Open a free workspace and turn your next rough thought into a
              clean, natural script.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Magnet strength={0.2}>
                <StarBorder>
                  <Link
                    href="/signup"
                    className="w-full sm:w-auto px-7 py-3.5 bg-violet-600 hover:bg-violet-500 text-white font-semibold text-sm rounded-[10.5px] transition-all shadow-sm hover:shadow-[0_0_28px_rgba(139,92,246,0.45)] active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    Start writing free
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </StarBorder>
              </Magnet>
              <Link
                href="/login"
                className="w-full sm:w-auto px-7 py-3.5 dark:text-zinc-400 text-[#94a3b8] font-semibold text-sm transition-colors hover:text-white dark:hover:text-white flex items-center justify-center"
              >
                Sign in →
              </Link>
            </div>
          </div>
        </ScrollScaleSection>
      </section>

      {/* ── FOOTER ── */}
      <footer className="dark:bg-[#060608] bg-[#09090b] border-t dark:border-zinc-800/70 border-[#27272a] py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 text-xs dark:text-zinc-500 text-[#71717a]">
          <Logo size={26} textSize="sm" />

          <div className="flex flex-wrap items-center justify-center gap-6 font-medium">
            <a
              href="#simulator"
              className="dark:hover:text-violet-400 hover:text-violet-300 transition-colors"
            >
              Walkthrough
            </a>
            <a
              href="#features"
              className="dark:hover:text-violet-400 hover:text-violet-300 transition-colors"
            >
              Features
            </a>
            <a
              href="#faq"
              className="dark:hover:text-violet-400 hover:text-violet-300 transition-colors"
            >
              FAQ
            </a>
            <Link
              href="/privacy"
              className="dark:hover:text-violet-400 hover:text-violet-300 transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="dark:hover:text-violet-400 hover:text-violet-300 transition-colors"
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
