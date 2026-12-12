"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Compass,
  Layers,
  Languages,
  SlidersHorizontal,
  BookmarkCheck,
  Mic,
} from "lucide-react";

export default function FeaturesBento() {
  const [watchlistTab, setWatchlistTab] = useState<"toWatch" | "watched">(
    "toWatch"
  );

  return (
    <section
      id="features"
      className="relative py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF65]">
            Built For Film Lovers
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-[#F5F0E8]">
            Six Pillars of{" "}
            <span className="text-gold-gradient">Cinema Discovery</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#ABA59C] leading-relaxed">
            Designed to get you from &ldquo;what should I watch tonight?&rdquo;
            to pressing play in seconds—without noisy feeds or sign-up walls.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {/* 1. Discover by Mood, Plot, or Memory */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="cinema-card rounded-3xl p-6 sm:p-7 lg:col-span-2 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E8B84B]/30 bg-[#E8B84B]/10 text-[#E8B84B]">
                <Compass className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#F5F0E8]">
                Discover by Mood, Plot, or Memory
              </h3>
              <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-[#ABA59C] max-w-xl">
                Describe a twist, a half-remembered scene, or an exact trope in
                your own words without needing the title. S Finder understands
                story intent, not just exact keyword matches.
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {[
                "Locked-room whodunit",
                "Slow-burn space mystery",
                "Mind-bending time paradox",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/[0.08] bg-[#0B0B0F] px-3 py-1 text-xs text-[#D4AF65]"
                >
                  &ldquo;{tag}&rdquo;
                </span>
              ))}
            </div>
          </motion.div>

          {/* 2. S Like Similarity Engine */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="cinema-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#A81C38]/45 bg-[#A81C38]/15 text-[#FCE38A]">
                <Layers className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#F5F0E8]">
                S Like Similarity Engine
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#ABA59C]">
                Start from any movie, series, or anime—or tap{" "}
                <span className="text-[#F5F0E8] font-medium">S Like</span> on
                any card—to uncover matches with similar tone and pacing without
                ever repeating the seed title.
              </p>
            </div>
            <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#0B0B0F] px-3.5 py-2.5 text-xs text-[#ABA59C] flex items-center justify-between">
              <span>Seed: Dark (2017)</span>
              <span className="text-[#E8B84B] font-semibold">→ 1899, Mr. Robot</span>
            </div>
          </motion.div>

          {/* 3. English, Hindi & Hinglish Ready */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="cinema-card rounded-3xl p-6 sm:p-7"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E8B84B]/30 bg-[#E8B84B]/10 text-[#E8B84B]">
              <Languages className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-[#F5F0E8]">
              English, Hindi &amp; Hinglish Ready
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#ABA59C]">
              Typo-tolerant, natural-language understanding across English,
              Hindi, and Hinglish—search the way you speak without switching
              keyboards.
            </p>
          </motion.div>

          {/* 4. Smart Multi-Criteria Filters */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="cinema-card rounded-3xl p-6 sm:p-7"
          >
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E8B84B]/30 bg-[#E8B84B]/10 text-[#E8B84B]">
              <SlidersHorizontal className="h-5 w-5" />
            </div>
            <h3 className="mt-5 text-xl font-bold text-[#F5F0E8]">
              Smart Multi-Criteria Filters
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#ABA59C]">
              Filter seamlessly by Movies, Series, Genre, and Country of Origin
              to pinpoint exactly what fits your evening.
            </p>
          </motion.div>

          {/* 5. On-Device Watchlist with live tab count badge */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="cinema-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between"
          >
            <div>
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E8B84B]/30 bg-[#E8B84B]/10 text-[#E8B84B]">
                <BookmarkCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-[#F5F0E8]">
                On-Device Watchlist
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#ABA59C]">
                Save titles into{" "}
                <span className="text-[#F5F0E8] font-medium">To Watch</span> and{" "}
                <span className="text-[#F5F0E8] font-medium">Watched</span>{" "}
                locally on your phone with instant tab counts.
              </p>
            </div>

            {/* Interactive Mini Watchlist Tab Preview */}
            <div className="mt-5 inline-flex rounded-xl bg-[#0B0B0F] p-1 border border-white/[0.08] self-start">
              <button
                type="button"
                onClick={() => setWatchlistTab("toWatch")}
                className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  watchlistTab === "toWatch"
                    ? "bg-[#1B1B22] text-[#FCE38A]"
                    : "text-[#ABA59C] hover:text-[#F5F0E8]"
                }`}
              >
                <span>To Watch</span>
                <span className="rounded-full bg-[#E8B84B]/20 px-1.5 py-0.5 text-[10px] font-bold text-[#E8B84B]">
                  12
                </span>
              </button>
              <button
                type="button"
                onClick={() => setWatchlistTab("watched")}
                className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
                  watchlistTab === "watched"
                    ? "bg-[#1B1B22] text-[#FCE38A]"
                    : "text-[#ABA59C] hover:text-[#F5F0E8]"
                }`}
              >
                <span>Watched</span>
                <span className="rounded-full bg-white/[0.08] px-1.5 py-0.5 text-[10px] font-bold text-[#ABA59C]">
                  28
                </span>
              </button>
            </div>
          </motion.div>

          {/* 6. Voice Search & Where to Watch */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="cinema-card rounded-3xl p-6 sm:p-7 lg:col-span-3 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#A81C38]/45 bg-[#A81C38]/15 text-[#FCE38A]">
                <Mic className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#F5F0E8]">
                  Voice Search &amp; Where to Watch
                </h3>
                <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#ABA59C] max-w-2xl">
                  Speak your query hands-free from the couch and check streaming
                  availability directly from any result card.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 text-xs font-medium text-[#D4AF65] border border-[#E8B84B]/25 bg-[#0B0B0F] rounded-full px-4 py-2 self-start sm:self-center">
              <span className="h-2 w-2 rounded-full bg-[#E8B84B]" />
              <span>Hands-free &amp; Instant</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
