"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, ChevronLeft, ChevronRight, Smartphone } from "lucide-react";
import { APP_SCREENS } from "@/data/screenshots";

export default function AppGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeScreen = APP_SCREENS[activeIndex];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev === 0 ? APP_SCREENS.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev === APP_SCREENS.length - 1 ? 0 : prev + 1));
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, handlePrev, handleNext]);

  return (
    <section
      id="preview"
      className="relative py-20 sm:py-28 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-16">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF65]">
            Inside The App
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-wide text-[#F5F0E8]">
            Crafted for <span className="text-gold-gradient">Android</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#ABA59C] leading-relaxed">
            Explore real screens from S Finder. Tap any tab to preview the
            flow, or click the phone screen to inspect full-size.
          </p>
        </div>

        {/* Interactive Split Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Screen Selector Tabs & Caption */}
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {APP_SCREENS.map((screen, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={screen.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-xl px-3.5 py-3 text-left border transition-all ${
                      isActive
                        ? "border-[#E8B84B]/60 bg-[#E8B84B]/12 text-[#FCE38A] shadow-[0_0_20px_rgba(232,184,75,0.12)]"
                        : "border-white/[0.08] bg-[#14141A]/80 text-[#ABA59C] hover:border-white/20 hover:text-[#F5F0E8]"
                    }`}
                  >
                    <span className="block text-[10px] uppercase tracking-wider text-[#736E67] mb-0.5">
                      0{idx + 1}
                    </span>
                    <span className="block text-xs sm:text-sm font-semibold truncate">
                      {screen.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active Screen Editorial Caption */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScreen.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="rounded-3xl border border-white/[0.08] bg-[#14141A]/90 p-6 sm:p-8"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E8B84B]/30 bg-[#0B0B0F] px-3 py-1 text-xs font-medium text-[#D4AF65]">
                  <Smartphone className="h-3.5 w-3.5 text-[#E8B84B]" />
                  <span>{activeScreen.badge}</span>
                </div>
                <h3 className="mt-4 text-xl sm:text-2xl font-bold text-[#F5F0E8]">
                  {activeScreen.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#ABA59C]">
                  {activeScreen.caption}
                </p>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="mt-6 inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#E8B84B] hover:text-[#FCE38A] transition-colors"
                >
                  <Maximize2 className="h-4 w-4" />
                  <span>Inspect full screenshot</span>
                </button>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Phone Frame Switcher */}
          <div className="lg:col-span-6 flex justify-center order-1 lg:order-2">
            <div className="relative">
              {/* Soft radial glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(232,184,75,0.16)_0%,rgba(168,28,56,0.12)_45%,transparent_72%)] blur-2xl"
              />

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                aria-label={`Open ${activeScreen.label} screenshot in lightbox`}
                className="group relative block w-[260px] sm:w-[290px] aspect-[9/19.5] rounded-[2.5rem] border border-white/[0.16] bg-[#0B0B0F] p-2.5 shadow-[0_28px_70px_rgba(0,0,0,0.85)] hover:border-[#E8B84B]/50 transition-colors focus:outline-none"
              >
                <div className="absolute top-3.5 left-1/2 -translate-x-1/2 z-10 h-1.5 w-16 rounded-full bg-white/15" />
                <div className="relative h-full w-full overflow-hidden rounded-[1.95rem] border border-white/[0.06] bg-[#07070A]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeScreen.src}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="relative h-full w-full"
                    >
                      <Image
                        src={activeScreen.src}
                        alt={`S Finder — ${activeScreen.title}`}
                        fill
                        sizes="(max-width: 640px) 260px, 290px"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Hover inspect pill */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#07070A]/85 backdrop-blur-md border border-[#E8B84B]/40 px-3 py-1.5 text-xs font-medium text-[#FCE38A]">
                      <Maximize2 className="h-3.5 w-3.5" />
                      Expand
                    </span>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={`${activeScreen.title} screenshot preview`}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex flex-col items-center max-w-md w-full"
            >
              {/* Top bar */}
              <div className="w-full flex items-center justify-between mb-3 px-1">
                <div>
                  <p className="text-sm font-semibold text-[#F5F0E8]">
                    {activeScreen.label}
                  </p>
                  <p className="text-xs text-[#ABA59C]">
                    {activeIndex + 1} of {APP_SCREENS.length}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close lightbox"
                  className="rounded-full border border-white/[0.14] bg-[#14141A] p-2 text-[#F5F0E8] hover:border-[#E8B84B]/50 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Image */}
              <div className="relative w-full max-w-[340px] aspect-[9/19.5] rounded-3xl overflow-hidden border border-white/[0.15] bg-[#0B0B0F] shadow-2xl">
                <Image
                  src={activeScreen.src}
                  alt={`S Finder — ${activeScreen.title}`}
                  fill
                  sizes="340px"
                  className="object-cover object-top"
                />
              </div>

              {/* Prev / Next Controls */}
              <div className="mt-4 flex items-center gap-4">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                  className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-[#14141A] px-4 py-2 text-xs font-medium text-[#F5F0E8] hover:border-[#E8B84B]/50 transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                  className="inline-flex items-center gap-1 rounded-full border border-white/[0.12] bg-[#14141A] px-4 py-2 text-xs font-medium text-[#F5F0E8] hover:border-[#E8B84B]/50 transition-colors"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
