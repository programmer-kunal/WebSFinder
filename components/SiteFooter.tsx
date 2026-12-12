import Image from "next/image";
import Link from "next/link";
import { Play, Shield, Mail, ArrowUpRight } from "lucide-react";
import { OFFICIAL_LINKS } from "@/data/links";

export default function SiteFooter() {
  return (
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
              S Finder is a movie, TV series, and anime discovery app. It helps
              you find titles and check where they are available; it does not
              host or stream full movies or TV episodes.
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
            <ul className="space-y-2.5 text-sm">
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
                <Link
                  href={OFFICIAL_LINKS.privacy}
                  className="inline-flex items-center gap-2 text-[#ABA59C] hover:text-[#FCE38A] transition-colors"
                >
                  <Shield className="h-3.5 w-3.5 text-[#E8B84B]" />
                  <span>Privacy Policy</span>
                </Link>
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
  );
}
