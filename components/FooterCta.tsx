import Image from "next/image";
import { Play } from "lucide-react";
import { OFFICIAL_LINKS } from "@/data/links";
import SiteFooter from "@/components/SiteFooter";

export default function FooterCta() {
  return (
    <div className="border-t border-white/[0.06]">
      {/* Final Download Banner */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        {/* Subtle stylized banner backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <Image
            src="/images/sfinder-banner.png"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-20 blur-[2px] scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#07070A] via-[#07070A]/80 to-[#07070A]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,184,75,0.12)_0%,transparent_65%)]" />
        </div>

        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF65]">
            Ready For Tonight&apos;s Watch
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-wide text-[#F5F0E8]">
            Stop Scrolling.{" "}
            <span className="text-gold-gradient">Start Watching.</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-[#ABA59C] leading-relaxed">
            Download S Finder on Android and turn any mood, half-remembered
            plot, or favorite show into your next great watch.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={OFFICIAL_LINKS.playStore}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#FCE38A] via-[#E8B84B] to-[#C68B2C] px-8 py-4 text-sm sm:text-base font-semibold text-[#07070A] shadow-[0_8px_32px_rgba(232,184,75,0.3)] hover:shadow-[0_12px_40px_rgba(232,184,75,0.5)] hover:-translate-y-0.5 transition-all"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Download on Google Play</span>
            </a>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
