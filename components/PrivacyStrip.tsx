import { ShieldCheck, HardDrive, FileText, ArrowUpRight } from "lucide-react";
import { OFFICIAL_LINKS } from "@/data/links";

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "No Account Required",
    description:
      "Open the app and start discovering immediately. No sign-ups, no passwords, and no social tracking walls.",
  },
  {
    icon: HardDrive,
    title: "On-Device Watchlist & History",
    description:
      "Your To Watch list, Watched titles, and search history stay stored locally on your Android device.",
  },
  {
    icon: FileText,
    title: "Transparent & Lightweight",
    description:
      "Built for speed and clarity with straightforward data practices you can verify anytime.",
    link: {
      label: "Read Privacy Policy",
      href: OFFICIAL_LINKS.privacy,
    },
  },
];

export default function PrivacyStrip() {
  return (
    <section
      id="privacy"
      className="relative py-16 sm:py-24 border-t border-white/[0.06] bg-[#0B0B0F]/60"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TRUST_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="cinema-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E8B84B]/25 bg-[#E8B84B]/10 text-[#E8B84B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#F5F0E8]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#ABA59C]">
                    {item.description}
                  </p>
                </div>

                {item.link && (
                  <a
                    href={item.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E8B84B] hover:text-[#FCE38A] transition-colors"
                  >
                    <span>{item.link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
