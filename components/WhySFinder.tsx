"use client";

import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";

const OTHER_APPS_POINTS = [
  {
    title: "Title-Locked Search",
    description:
      "Expects exact movie names, cast lists, or rigid genre checkboxes.",
  },
  {
    title: 'Generic "More Like This" Lists',
    description:
      "Repeats mainstream algorithms without matching tone or pacing.",
  },
  {
    title: "Rigid English Keywords",
    description:
      "Breaks on conversational phrasing, Hinglish queries, or minor typos.",
  },
  {
    title: "Unexplained Poster Grids",
    description:
      "Drops lists of titles without telling you why they match your mood.",
  },
  {
    title: "Account Walls & Tracking",
    description:
      "Forces sign-ups, profiles, and algorithm feeds just to save a watchlist.",
  },
];

const SFINDER_POINTS = [
  {
    title: "Search by Story, Mood, or Memory",
    description:
      "Describe a single scene, plot twist, or trope in your own words—no title needed.",
  },
  {
    title: "S Like Narrative Matching",
    description:
      "Start from any movie, series, or anime to find picks with matching tone and storytelling energy, never repeating the seed title.",
  },
  {
    title: "English, Hindi & Hinglish Ready",
    description:
      "Understands natural, typo-tolerant everyday language without switching keyboards.",
  },
  {
    title: 'Clear "Why This Matches" Reasons',
    description:
      "Every recommendation explains the story connection right on the card.",
  },
  {
    title: "Zero-Account, On-Device Privacy",
    description:
      "Open and discover immediately; Watchlist and Recent Searches stay strictly on your Android device.",
  },
];

export default function WhySFinder() {
  return (
    <section
      id="why-sfinder"
      className="relative py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF65]">
            WHY S FINDER
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-[#F5F0E8]">
            BUILT DIFFERENT FROM{" "}
            <span className="text-gold-gradient">OTHER DISCOVERY APPS</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#ABA59C] leading-relaxed">
            Most streaming apps and movie databases only work when you already
            know the exact title, actor, or director. S Finder is built for how
            people actually think about stories, moods, and half-remembered
            scenes.
          </p>
        </div>

        {/* Side-by-Side Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Left Card — Other Discovery Apps */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl border border-white/[0.08] bg-[#14141A]/70 p-6 sm:p-8 flex flex-col"
          >
            <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/[0.08]">
              <h3 className="text-lg sm:text-xl font-bold text-[#ABA59C]">
                Other Discovery Apps
              </h3>
              <span className="rounded-full border border-white/[0.08] bg-[#0B0B0F] px-3 py-1 text-[11px] font-medium uppercase tracking-wider text-[#736E67]">
                Conventional
              </span>
            </div>

            <ul className="mt-6 space-y-5 flex-1">
              {OTHER_APPS_POINTS.map((point) => (
                <li key={point.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-[#0B0B0F] text-[#736E67]">
                    <Minus className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-[#F5F0E8]/85">
                      {point.title}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#736E67]">
                      {point.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Right Card — S Finder */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="relative rounded-3xl border border-[#E8B84B]/40 bg-gradient-to-b from-[#1B1B22]/90 to-[#14141A]/95 p-6 sm:p-8 flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.65),0_0_36px_rgba(232,184,75,0.1)]"
          >
            <div className="flex items-center justify-between gap-3 pb-5 border-b border-[#E8B84B]/20">
              <h3 className="font-display text-lg sm:text-xl font-bold tracking-wide text-gold-gradient">
                S Finder
              </h3>
              <span className="rounded-full border border-[#E8B84B]/40 bg-[#E8B84B]/12 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#FCE38A]">
                Story-First
              </span>
            </div>

            <ul className="mt-6 space-y-5 flex-1">
              {SFINDER_POINTS.map((point) => (
                <li key={point.title} className="flex items-start gap-3.5">
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#E8B84B]/45 bg-[#E8B84B]/15 text-[#FCE38A]">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-sm sm:text-base font-semibold text-[#F5F0E8]">
                      {point.title}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#ABA59C]">
                      {point.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
