import Image from "next/image";
import { Play, Shield, Mail, ArrowUpRight } from "lucide-react";
import { OFFICIAL_LINKS } from "@/data/links";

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

      {/* Brand Footer */}
      <footer className="border-t border-white/[0.08] bg-[#07070A] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/[0.08]">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 rounded-xl overflow-hidden border border-[#E8B84B]/35">
                  <Image
                    src="/images/sfinder-logo.png"
                    alt="S Finder Logo"
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="font-display text-lg font-bold tracking-wider text-gold-gradient block leading-none">
                    S FINDER
                  </span>
                  <span className="text-xs text-[#ABA59C] mt-1 block">
                    Discover What To Watch
                  </span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#ABA59C] leading-relaxed max-w-sm">
                S Finder is a movie, TV series, and anime discovery app. It
                helps you find titles and check where they are available; it
                does not host or stream full movies or TV episodes.
              </p>
            </div>

            {/* Developer Brand Column */}
            <div className="md:col-span-3 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#736E67]">
                Developer
              </p>
              <a
                href={OFFICIAL_LINKS.kavtors}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-2xl border border-white/[0.08] bg-[#14141A]/70 p-4 hover:border-[#E8B84B]/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-[#F5F0E8] group-hover:text-[#FCE38A] transition-colors">
                    Built by KAVTORS
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#E8B84B]" />
                </div>
                <p className="mt-1 text-xs text-[#ABA59C]">
                  Building Modern Digital Products
                </p>
              </a>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-4 space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#736E67]">
                Official Links
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                <li>
                  <a
                    href={OFFICIAL_LINKS.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#ABA59C] hover:text-[#FCE38A] transition-colors"
                  >
                    <Play className="h-3.5 w-3.5 text-[#E8B84B]" />
                    <span>Google Play</span>
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_LINKS.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#ABA59C] hover:text-[#FCE38A] transition-colors"
                  >
                    <svg
                      className="h-3.5 w-3.5 text-[#E8B84B] fill-current"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                    </svg>
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a
                    href={OFFICIAL_LINKS.privacy}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#ABA59C] hover:text-[#FCE38A] transition-colors"
                  >
                    <Shield className="h-3.5 w-3.5 text-[#E8B84B]" />
                    <span>Privacy Policy</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${OFFICIAL_LINKS.supportEmail}`}
                    className="inline-flex items-center gap-2 text-[#ABA59C] hover:text-[#FCE38A] transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#E8B84B]" />
                    <span>Support</span>
                  </a>
                </li>
              </ul>
              <p className="pt-1 text-xs text-[#736E67]">
                Contact:{" "}
                <a
                  href={`mailto:${OFFICIAL_LINKS.supportEmail}`}
                  className="text-[#ABA59C] hover:text-[#E8B84B] transition-colors"
                >
                  {OFFICIAL_LINKS.supportEmail}
                </a>
              </p>
            </div>
          </div>

          {/* Bottom Legal & Data Attributions */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#736E67]">
            <p>© 2026 KAVTORS (Kunal). All rights reserved.</p>
            <p className="text-[#736E67]">
              Data attributions:{" "}
              <a
                href="https://www.tvmaze.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ABA59C] hover:text-[#E8B84B] underline underline-offset-2"
              >
                TVmaze
              </a>{" "}
              (CC BY-SA 4.0) &amp;{" "}
              <a
                href="https://www.wikidata.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ABA59C] hover:text-[#E8B84B] underline underline-offset-2"
              >
                Wikidata
              </a>{" "}
              (CC0).
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
