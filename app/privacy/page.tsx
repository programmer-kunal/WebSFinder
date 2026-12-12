import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Mail, ArrowUpRight } from "lucide-react";
import SiteFooter from "@/components/SiteFooter";
import { OFFICIAL_LINKS } from "@/data/links";

export const metadata: Metadata = {
  title: "Privacy Policy — S Finder",
  description:
    "Privacy Policy for S Finder (Android) by KAVTORS. Learn how S Finder handles search queries transiently, keeps your watchlist on-device, and protects your privacy with zero accounts.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy — S Finder",
    description:
      "Privacy-first movie, TV series, and anime discovery. No accounts, no tracking, and on-device watchlist storage.",
    url: "/privacy",
    images: ["/images/sfinder-banner.png"],
  },
};

const METADATA_BADGES = [
  { label: "Developer / Brand", value: "KAVTORS" },
  { label: "Application", value: "S Finder (Android)" },
  { label: "Effective Date", value: "October 26, 2026" },
  { label: "Last Updated", value: "December 12, 2026" },
];

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#07070A] text-[#F5F0E8]">
      {/* Sticky Header with Back to Home */}
      <header className="sticky top-0 z-50 bg-[#07070A]/85 backdrop-blur-xl border-b border-white/[0.08]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
            <Link
              href="/"
              className="flex items-center gap-3 group focus:outline-none"
              aria-label="S Finder Home"
            >
              <div className="relative h-9 w-9 rounded-xl overflow-hidden border border-[#E8B84B]/30 group-hover:border-[#E8B84B]/70 transition-colors">
                <Image
                  src="/images/sfinder-logo.png"
                  alt="S Finder Logo"
                  fill
                  sizes="36px"
                  className="object-cover"
                  priority
                />
              </div>
              <span className="font-display text-base sm:text-lg font-bold tracking-wider text-gold-gradient">
                S FINDER
              </span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#14141A] px-4 py-2 text-xs sm:text-sm font-medium text-[#F5F0E8] hover:border-[#E8B84B]/50 hover:text-[#FCE38A] transition-colors"
            >
              <ArrowLeft className="h-4 w-4 text-[#E8B84B]" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 py-12 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          {/* Page Header */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF65]">
              Legal &amp; Transparency
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-wide text-[#F5F0E8]">
              Privacy <span className="text-gold-gradient">Policy</span>
            </h1>

            {/* Header Metadata Badges */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {METADATA_BADGES.map((badge) => (
                <div
                  key={badge.label}
                  className="rounded-xl border border-white/[0.08] bg-[#14141A] px-4 py-3"
                >
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#736E67]">
                    {badge.label}
                  </span>
                  <span className="mt-1 block text-xs sm:text-sm font-semibold text-[#F5F0E8]">
                    {badge.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Privacy Commitment Callout Card */}
          <div className="mt-8 rounded-2xl border border-[#E8B84B]/35 bg-gradient-to-br from-[#14141A] to-[#0B0B0F] p-6 sm:p-7 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
            <div className="flex items-start gap-4">
              <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E8B84B]/35 bg-[#E8B84B]/10 text-[#E8B84B]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base sm:text-lg font-bold text-[#FCE38A]">
                  Our Core Privacy Commitment
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#ABA59C]">
                  S Finder does not require user accounts, passwords, or personal
                  profiles. We do not track user identity, collect precise
                  location, sell data to advertisers, or store your search
                  history in a user database. S Finder is built exclusively to
                  help you discover movies, TV series, and anime cleanly and
                  privately.
                </p>
              </div>
            </div>
          </div>

          {/* Comprehensive Policy Sections */}
          <div className="mt-10 space-y-6">
            <section className="rounded-2xl border border-white/[0.08] bg-[#14141A]/75 p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#F5F0E8]">
                1. Introduction
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#ABA59C]">
                This Privacy Policy describes how{" "}
                <strong className="text-[#F5F0E8]">KAVTORS</strong> handles
                information in connection with the{" "}
                <strong className="text-[#F5F0E8]">S Finder</strong> Android
                application and its official product website at{" "}
                <span className="text-[#D4AF65]">websfinder.vercel.app</span>.
                By using S Finder, you agree to the straightforward,
                minimal-data practices outlined below.
              </p>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#14141A]/75 p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#F5F0E8]">
                2. Information We Do Not Collect
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#ABA59C]">
                S Finder is designed to work immediately without personal
                onboarding. We do <strong className="text-[#F5F0E8]">not</strong>{" "}
                collect, request, or store:
              </p>
              <ul className="mt-3 list-disc list-inside space-y-1.5 text-sm text-[#ABA59C]">
                <li>User accounts, names, email addresses, or passwords</li>
                <li>Personal profiles or behavioral advertising identifiers</li>
                <li>Device contacts, photos, or personal files</li>
                <li>Precise GPS or background location data</li>
                <li>Third-party cross-app tracking or ad-network telemetry</li>
              </ul>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#14141A]/75 p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#F5F0E8]">
                3. Search Queries &amp; Transient Processing
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#ABA59C]">
                When you submit a query in <strong className="text-[#F5F0E8]">Discover</strong>{" "}
                or <strong className="text-[#F5F0E8]">S Like</strong>, the text
                you enter is sent transiently through our Cloudflare Workers
                backend and the Google Gemini API solely to interpret your
                intent and return matching movie, series, or anime
                recommendations. Queries are processed on demand with zero
                background scanning and are not stored in a personal user
                database.
              </p>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#14141A]/75 p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#F5F0E8]">
                4. On-Device Data (Watchlist &amp; Recent Searches)
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#ABA59C]">
                Titles you save to your{" "}
                <strong className="text-[#F5F0E8]">To Watch</strong> or{" "}
                <strong className="text-[#F5F0E8]">Watched</strong> lists, along
                with your Recent Searches, are stored strictly locally on your
                device using Android local storage. This data never leaves your
                phone as a user profile and can be cleared anytime within the
                app or by uninstalling S Finder.
              </p>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#14141A]/75 p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#F5F0E8]">
                5. Voice Search
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#ABA59C]">
                Optional hands-free voice search relies on your device&apos;s
                built-in Android speech recognition service to convert speech
                into text. S Finder does not record, intercept, or store audio
                files on any server.
              </p>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#14141A]/75 p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#F5F0E8]">
                6. Third-Party Metadata &amp; External Links
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#ABA59C]">
                S Finder displays publicly available title metadata, posters,
                and episode details sourced from catalogs such as{" "}
                <strong className="text-[#F5F0E8]">TVmaze</strong>,{" "}
                <strong className="text-[#F5F0E8]">Wikidata</strong>, and{" "}
                <strong className="text-[#F5F0E8]">Wikipedia</strong>. External
                links—such as &ldquo;Where to Watch&rdquo; destinations or
                Google Play Store pages—open third-party services governed by
                their own privacy policies.
              </p>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#14141A]/75 p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#F5F0E8]">
                7. Data Security &amp; Rate Limiting
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#ABA59C]">
                All network communication between the S Finder app and our API
                endpoints uses encrypted HTTPS/TLS transit. To protect service
                reliability against automated abuse, our backend may apply
                temporary IP-based rate limiting without creating persistent
                user profiles.
              </p>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#14141A]/75 p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#F5F0E8]">
                8. Children&apos;s Privacy
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#ABA59C]">
                S Finder does not knowingly collect personal information from
                children under the age of 13. Because the app requires no
                registration or personal details, no personal child data is
                retained.
              </p>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#14141A]/75 p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#F5F0E8]">
                9. Changes to This Policy
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#ABA59C]">
                We may update this Privacy Policy from time to time to reflect
                app improvements or regulatory requirements. Any updates will be
                posted directly on{" "}
                <span className="text-[#D4AF65]">
                  https://websfinder.vercel.app/privacy
                </span>{" "}
                with an updated revision date.
              </p>
            </section>

            <section className="rounded-2xl border border-white/[0.08] bg-[#14141A]/75 p-6 sm:p-7">
              <h2 className="text-lg sm:text-xl font-bold text-[#F5F0E8]">
                10. Contact Us
              </h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#ABA59C]">
                If you have questions or feedback about this Privacy Policy or
                S Finder, please reach out directly:
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={`mailto:${OFFICIAL_LINKS.supportEmail}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#E8B84B]/35 bg-[#0B0B0F] px-4 py-2 font-medium text-[#FCE38A] hover:border-[#E8B84B]/70 transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#E8B84B]" />
                  <span>{OFFICIAL_LINKS.supportEmail}</span>
                </a>
                <a
                  href={OFFICIAL_LINKS.kavtors}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#ABA59C] hover:text-[#FCE38A] transition-colors"
                >
                  <span>KAVTORS</span>
                  <ArrowUpRight className="h-4 w-4 text-[#E8B84B]" />
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
