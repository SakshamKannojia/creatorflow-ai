"use client";

import React from "react";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import Card3DTilt from "./Card3DTilt";

export default function Testimonials3D() {
  const testimonials = [
    {
      name: "Marcus Vance",
      handle: "@marcusvance_tech",
      channel: "840K Subscribers on YouTube",
      metric: "85% avg watch-through on Shorts",
      initials: "MV",
      quote:
        "Before CreatorFlow, we spent two whole days arguing over openings and cutaway clips. Now we go from idea to shoot-ready script in five minutes and nail it in one take.",
    },
    {
      name: "Elena Rostova",
      handle: "@elenacodes",
      channel: "420K Followers on TikTok & IG",
      metric: "From 1 video/week to 5/week",
      initials: "ER",
      quote:
        "The Voice Profile feels eerily close to how I actually talk. It doesn't hand me generic corporate sentences — it keeps my dry humor and natural cadence intact.",
    },
    {
      name: "David Sterling",
      handle: "@davidgrowth",
      channel: "Founder, SaaS Weekly (180K Subs)",
      metric: "3 tools replaced with 1 workspace",
      initials: "DS",
      quote:
        "We replaced three messy docs, a notes app, and a separate teleprompter with just CreatorFlow. Filming days feel calm again.",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-6xl mx-auto">
      {testimonials.map((t, idx) => {
        const isFeatured = idx === 1;
        return (
          <motion.div
            key={t.handle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease: "easeOut" }}
          >
            <Card3DTilt
              intensity={5}
              glareOpacity={0.04}
              className="h-full"
            >
              <div
                className={`h-full rounded-2xl p-7 border flex flex-col justify-between card-hover relative overflow-hidden transition-all duration-300 ${isFeatured
                  ? "dark:bg-[#241911] dark:border-violet-700/50 bg-[#18181b] border-[#3f3f46]/30 shadow-lg"
                  : "dark:bg-[#1b1410] dark:border-[#33261b] bg-white border-[#e2e8f0] shadow-sm"
                  }`}
              >
                <div>
                  {/* Metric badge */}
                  <div
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-5 ${isFeatured
                      ? "dark:bg-violet-950/60 dark:text-amber-300 dark:border-violet-700/50 bg-[#3f3f46]/40 text-[#cbd5e1] border border-[#3f3f46]/30"
                      : "dark:bg-[#261d16] dark:text-amber-300 dark:border-[#3a2c20] bg-amber-50 text-amber-800 border border-amber-200/70"
                      }`}
                  >
                    <TrendingUp className="w-3.5 h-3.5 text-violet-500 dark:text-amber-400" />
                    {t.metric}
                  </div>

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-4 h-4 ${isFeatured
                          ? "text-amber-400"
                          : "dark:text-amber-400 text-amber-500"
                          }`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Quote */}
                  <p
                    className={`text-sm leading-relaxed mb-6 font-normal ${isFeatured
                      ? "dark:text-stone-200 text-[#f1f5f9]"
                      : "dark:text-stone-300 text-[#475569]"
                      }`}
                  >
                    &quot;{t.quote}&quot;
                  </p>
                </div>

                {/* Author */}
                <div
                  className={`flex items-center gap-3 pt-4 border-t ${isFeatured
                    ? "dark:border-[#33261b] border-[#3f3f46]/30"
                    : "dark:border-[#2e2218] border-[#f1f5f9]"
                    }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full font-bold text-xs flex items-center justify-center flex-shrink-0 shadow-sm ${isFeatured
                      ? "bg-amber-600 text-white"
                      : "dark:bg-[#261d16] dark:text-amber-400 bg-amber-100 text-amber-900 border dark:border-[#3a2c20] border-amber-200"
                      }`}
                  >
                    {t.initials}
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-sm font-semibold truncate ${isFeatured
                        ? "dark:text-white text-[#f1f5f9]"
                        : "dark:text-white text-[#0f172a]"
                        }`}
                    >
                      {t.name}
                    </div>
                    <div
                      className={`text-xs truncate ${isFeatured
                        ? "dark:text-amber-300/75 text-[#64748b]"
                        : "dark:text-stone-400 text-[#64748b]"
                        }`}
                    >
                      {t.handle} · {t.channel}
                    </div>
                  </div>
                </div>
              </div>
            </Card3DTilt>
          </motion.div>
        );
      })}
    </div>
  );
}
