"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Layers,
  Star,
  Film,
  Tv,
  ArrowUpRight,
  X,
  Compass,
} from "lucide-react";
import {
  DISCOVER_CHIPS,
  SLIKE_CHIPS,
  searchSimulator,
  type MediaFilter,
  type SimulatorMode,
} from "@/data/simulatorData";
import { OFFICIAL_LINKS } from "@/data/links";

const MEDIA_FILTERS: MediaFilter[] = ["All", "Movies", "Series"];

export default function DiscoverySimulator() {
  const [mode, setMode] = useState<SimulatorMode>("discover");
  const [query, setQuery] = useState<string>(DISCOVER_CHIPS[0]);
  const [mediaFilter, setMediaFilter] = useState<MediaFilter>("All");

  const activeChips = mode === "discover" ? DISCOVER_CHIPS : SLIKE_CHIPS;

  const handleModeSwitch = (nextMode: SimulatorMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    setQuery(nextMode === "discover" ? DISCOVER_CHIPS[0] : SLIKE_CHIPS[0]);
    setMediaFilter("All");
  };

  const { items } = useMemo(
    () => searchSimulator(mode, query, mediaFilter),
    [mode, query, mediaFilter]
  );

  return (
    <section
      id="try-demo"
      className="relative py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF65]">
            Interactive Preview
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-[#F5F0E8]">
            Try <span className="text-gold-gradient">S Finder</span> Live
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#ABA59C] leading-relaxed">
            Experience how S Finder turns vague plot memories, Hinglish vibes,
            or favorite titles into curated recommendations.
          </p>
        </div>

        {/* Simulator Container */}
        <div className="rounded-3xl border border-white/[0.09] bg-[#0B0B0F]/95 p-4 sm:p-8 lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
          {/* Top Controls: Mode Toggle + Media Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-6 border-b border-white/[0.08]">
            {/* Mode Toggle */}
            <div className="inline-flex rounded-2xl bg-[#14141A] p-1.5 border border-white/[0.07] self-start">
              <button
                type="button"
                onClick={() => handleModeSwitch("discover")}
                className={`flex items-center gap-2 rounded-xl px-4 sm:px-5 py-2.5 text-sm font-semibold transition-all ${
                  mode === "discover"
                    ? "bg-gradient-to-r from-[#FCE38A] via-[#E8B84B] to-[#C68B2C] text-[#07070A] shadow-[0_4px_18px_rgba(232,184,75,0.28)]"
                    : "text-[#ABA59C] hover:text-[#F5F0E8]"
                }`}
              >
                <Compass className="h-4 w-4" />
                <span>Discover</span>
              </button>
              <button
                type="button"
                onClick={() => handleModeSwitch("slike")}
                className={`flex items-center gap-2 rounded-xl px-4 sm:px-5 py-2.5 text-sm font-semibold transition-all ${
                  mode === "slike"
                    ? "bg-gradient-to-r from-[#FCE38A] via-[#E8B84B] to-[#C68B2C] text-[#07070A] shadow-[0_4px_18px_rgba(232,184,75,0.28)]"
                    : "text-[#ABA59C] hover:text-[#F5F0E8]"
                }`}
              >
                <Layers className="h-4 w-4" />
                <span>S Like</span>
              </button>
            </div>

            {/* Media Filter Pills */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs uppercase tracking-wider text-[#736E67] mr-1">
                Format:
              </span>
              {MEDIA_FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setMediaFilter(filter)}
                  className={`rounded-full px-4 py-1.5 text-xs sm:text-sm font-medium border transition-all ${
                    mediaFilter === filter
                      ? "border-[#E8B84B]/60 bg-[#E8B84B]/15 text-[#FCE38A]"
                      : "border-white/[0.08] bg-[#14141A] text-[#ABA59C] hover:border-white/20 hover:text-[#F5F0E8]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          {/* Mode Subtitle */}
          <p className="mt-5 text-sm text-[#D4AF65] italic">
            {mode === "discover"
              ? '"I know the vibe or scene, help me find it."'
              : '"I loved this exact show, give me my next obsession."'}
          </p>

          {/* Search Input */}
          <div className="mt-3 relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#E8B84B]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                mode === "discover"
                  ? "Describe a plot, mood, twist, or scene in English or Hinglish..."
                  : "Enter a movie, series, or anime you loved (e.g., Dark, Inception)..."
              }
              aria-label={
                mode === "discover"
                  ? "Discover movies or series by description"
                  : "Find titles similar to a favorite show"
              }
              className="w-full rounded-2xl border border-white/[0.1] bg-[#14141A] pl-12 pr-11 py-4 text-sm sm:text-base text-[#F5F0E8] placeholder:text-[#736E67] focus:outline-none focus:border-[#E8B84B]/60 focus:ring-1 focus:ring-[#E8B84B]/30 transition-all"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search query"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[#736E67] hover:bg-white/[0.06] hover:text-[#F5F0E8] transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Starter Chips */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-[#736E67] mr-1">
              {mode === "discover" ? "Try a prompt:" : "Try a seed title:"}
            </span>
            {activeChips.map((chip) => {
              const isActive =
                query.trim().toLowerCase() === chip.toLowerCase();
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => setQuery(chip)}
                  className={`rounded-full px-3.5 py-1.5 text-xs sm:text-[13px] font-medium border transition-all text-left ${
                    isActive
                      ? "border-[#E8B84B]/65 bg-[#E8B84B]/15 text-[#FCE38A]"
                      : "border-white/[0.08] bg-[#14141A]/80 text-[#ABA59C] hover:border-[#E8B84B]/35 hover:text-[#F5F0E8]"
                  }`}
                >
                  {chip}
                </button>
              );
            })}
          </div>

          {/* Live Filtered Results */}
          <div className="mt-8">
            {items.length > 0 ? (
              <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5"
              >
                <AnimatePresence mode="popLayout">
                  {items.map((item) => (
                    <motion.article
                      key={`${mode}-${item.id}`}
                      layout
                      initial={{ opacity: 0, y: 12, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="cinema-card rounded-2xl p-5 flex flex-col justify-between gap-4"
                    >
                      <div>
                        {/* Card Top Meta */}
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#0B0B0F] px-2 py-0.5 text-[11px] font-medium text-[#D4AF65]">
                                {item.mediaType === "Movie" ? (
                                  <Film className="h-3 w-3" />
                                ) : (
                                  <Tv className="h-3 w-3" />
                                )}
                                {item.subType === "Anime"
                                  ? "Anime"
                                  : item.mediaType}
                              </span>
                              <span className="text-xs text-[#736E67]">
                                {item.year}
                              </span>
                            </div>
                            <h3 className="mt-2 text-lg sm:text-xl font-bold text-[#F5F0E8] tracking-tight">
                              {item.title}
                            </h3>
                          </div>

                          {/* Rating */}
                          <div className="inline-flex items-center gap-1 rounded-lg border border-[#E8B84B]/30 bg-[#E8B84B]/10 px-2.5 py-1 text-xs font-semibold text-[#FCE38A] shrink-0">
                            <Star className="h-3.5 w-3.5 fill-[#E8B84B] text-[#E8B84B]" />
                            <span>{item.rating}</span>
                          </div>
                        </div>

                        {/* Genres */}
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {item.genres.map((genre) => (
                            <span
                              key={genre}
                              className="rounded-md bg-white/[0.04] px-2 py-0.5 text-[11px] text-[#ABA59C]"
                            >
                              {genre}
                            </span>
                          ))}
                        </div>

                        {/* Why This Matches */}
                        <div className="mt-4 rounded-xl border border-white/[0.06] bg-[#0B0B0F]/70 p-3.5">
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#D4AF65] mb-1">
                            Why this matches
                          </p>
                          <p className="text-xs sm:text-sm leading-relaxed text-[#ABA59C]">
                            {item.whyMatches}
                          </p>
                        </div>
                      </div>

                      {/* Card Footer Action */}
                      <div className="pt-1 flex items-center justify-between gap-3">
                        <a
                          href={OFFICIAL_LINKS.playStore}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#E8B84B] hover:text-[#FCE38A] transition-colors"
                        >
                          <span>Try in S Finder App</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="rounded-2xl border border-white/[0.08] bg-[#14141A]/60 p-8 text-center">
                <p className="text-sm text-[#ABA59C]">
                  No {mediaFilter.toLowerCase()} matched this exact demo prompt.
                </p>
                <button
                  type="button"
                  onClick={() => setMediaFilter("All")}
                  className="mt-3 rounded-full border border-[#E8B84B]/45 px-4 py-1.5 text-xs font-semibold text-[#FCE38A] hover:bg-[#E8B84B]/15 transition-colors"
                >
                  Show All Formats
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
