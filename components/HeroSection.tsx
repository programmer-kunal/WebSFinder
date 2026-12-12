"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Play, Compass, Film } from "lucide-react";
import { OFFICIAL_LINKS } from "@/data/links";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32">
      {/* Midnight Cinema Ambient Lighting (Velvet Crimson + Cinema Gold + Midnight Navy) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 h-[480px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(16,27,48,0.55)_0%,transparent_70%)] blur-2xl" />
        <div className="absolute top-12 -right-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(168,28,56,0.24)_0%,rgba(120,48,60,0.08)_45%,transparent_72%)] blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-[440px] w-[440px] rounded-full bg-[radial-gradient(circle,rgba(232,184,75,0.14)_0%,transparent_70%)] blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Brand Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="lg:col-span-7 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8B84B]/30 bg-[#14141A]/80 px-3.5 py-1.5 text-xs font-medium tracking-wide text-[#D4AF65] mb-6">
              <Film className="h-3.5 w-3.5 text-[#E8B84B]" />
              <span>Native Android Cinema Discovery</span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-[0.06em] text-gold-gradient leading-[1.08]">
              S FINDER
            </h1>

            <p className="mt-3 text-xl sm:text-2xl lg:text-[28px] font-medium tracking-tight text-[#F5F0E8]">
              Discover What To Watch
            </p>

            {/* Golden Horizon Flare Divider */}
            <div className="my-6 max-w-md mx-auto lg:mx-0">
              <div className="horizon-flare" />
              <p className="mt-3 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#D4AF65]">
                Movies <span className="text-[#E8B84B] mx-1.5">•</span> Series{" "}
                <span className="text-[#E8B84B] mx-1.5">•</span> Stories{" "}
                <span className="text-[#E8B84B] mx-1.5">•</span> Moods
              </p>
            </div>

            <p className="mt-5 max-w-xl mx-auto lg:mx-0 text-base sm:text-lg leading-relaxed text-[#ABA59C]">
              Find movies &amp; series matched to your mood, plot idea, or
              favorite titles. Search naturally in English, Hindi, or
              Hinglish—with zero accounts and instant results.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href={OFFICIAL_LINKS.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FCE38A] via-[#E8B84B] to-[#C68B2C] px-7 py-3.5 text-sm sm:text-base font-semibold text-[#07070A] shadow-[0_8px_32px_rgba(232,184,75,0.28)] hover:shadow-[0_12px_40px_rgba(232,184,75,0.45)] hover:-translate-y-0.5 transition-all"
              >
                <Play className="h-4 w-4 fill-current" />
                <span>Download on Google Play</span>
              </a>

              <a
                href="#try-demo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full border border-white/[0.14] bg-[#14141A]/80 px-7 py-3.5 text-sm sm:text-base font-medium text-[#F5F0E8] hover:border-[#E8B84B]/50 hover:bg-[#1B1B22] transition-all"
              >
                <Compass className="h-4 w-4 text-[#E8B84B]" />
                <span>Explore Live Demo</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Floating Midnight Cinema Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            {/* Ambient Crimson + Gold Halo behind showcase */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(168,28,56,0.32)_0%,rgba(232,184,75,0.16)_45%,transparent_72%)] blur-2xl"
            />

            <div className="relative w-full max-w-[340px] sm:max-w-[380px] flex items-center justify-center py-4">
              {/* Angled Real App Phone Frame */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-[250px] sm:w-[272px] aspect-[9/19.5] rounded-[2.4rem] border border-white/[0.16] bg-[#0B0B0F] p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(232,184,75,0.12)] rotate-[2deg]"
              >
                {/* Top speaker notch */}
                <div className="absolute top-3.5 left-1/2 -translate-x-1/2 z-10 h-1.5 w-16 rounded-full bg-white/15" />
                <div className="relative h-full w-full overflow-hidden rounded-[1.85rem] border border-white/[0.06] bg-[#07070A]">
                  <Image
                    src="/screenshots/HomeScreen.jpeg"
                    alt="S Finder Android Home Screen"
                    fill
                    sizes="(max-width: 640px) 250px, 272px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </motion.div>

              {/* Floating Brand Emblem Card */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.6,
                }}
                className="absolute -left-2 sm:-left-6 bottom-10 z-20 flex items-center gap-3 rounded-2xl border border-[#E8B84B]/35 bg-[#14141A]/95 backdrop-blur-md p-3 pr-4 shadow-[0_16px_40px_rgba(0,0,0,0.75)]"
              >
                <div className="relative h-12 w-12 rounded-xl overflow-hidden border border-[#E8B84B]/40 shrink-0">
                  <Image
                    src="/images/sfinder-logo.png"
                    alt="S Finder Emblem"
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#F5F0E8]">
                    Discover &amp; S Like
                  </p>
                  <p className="text-[11px] text-[#D4AF65]">
                    Movies • Series • Anime
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
