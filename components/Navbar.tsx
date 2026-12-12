"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, Play } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { OFFICIAL_LINKS } from "@/data/links";

const NAV_LINKS = [
  { label: "Try Demo", href: "#try-demo" },
  { label: "Why S Finder", href: "/#why-sfinder" },
  { label: "Features", href: "#features" },
  { label: "Preview", href: "#preview" },
  { label: "Privacy", href: "#privacy" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#07070A]/85 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_8px_32px_rgba(0,0,0,0.6)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="S Finder Home"
          >
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-xl overflow-hidden border border-[#E8B84B]/30 shadow-[0_0_20px_rgba(232,184,75,0.18)] group-hover:border-[#E8B84B]/70 transition-colors">
              <Image
                src="/images/sfinder-logo.png"
                alt="S Finder Logo"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-base sm:text-lg font-bold tracking-wider text-gold-gradient leading-none">
                S FINDER
              </span>
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#ABA59C] mt-1 hidden sm:block">
                By KAVTORS
              </span>
            </div>
          </a>

          {/* Desktop Center Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#ABA59C] hover:text-[#F5F0E8] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#E8B84B] hover:after:w-full after:transition-all after:duration-200"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href={OFFICIAL_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FCE38A] via-[#E8B84B] to-[#C68B2C] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#07070A] shadow-[0_0_24px_rgba(232,184,75,0.25)] hover:shadow-[0_0_32px_rgba(232,184,75,0.45)] hover:brightness-105 transition-all"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Get on Google Play</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center rounded-lg border border-white/[0.1] bg-[#14141A]/90 p-2 text-[#F5F0E8] hover:border-[#E8B84B]/45 transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="md:hidden overflow-hidden bg-[#0B0B0F]/95 backdrop-blur-xl border-b border-white/[0.08]"
          >
            <div className="px-4 py-5 space-y-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-[#F5F0E8] hover:bg-[#14141A] hover:text-[#E8B84B] transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-3 border-t border-white/[0.08]">
                <a
                  href={OFFICIAL_LINKS.playStore}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FCE38A] via-[#E8B84B] to-[#C68B2C] px-5 py-3 text-sm font-semibold text-[#07070A]"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Get on Google Play</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
