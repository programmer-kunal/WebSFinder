import type { Metadata, Viewport } from "next";
import { Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const siteUrl = "https://websfinder.vercel.app";

export const viewport: Viewport = {
  themeColor: "#07070A",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "S Finder — Discover What To Watch | Movies, Series & Anime",
    template: "%s | S Finder",
  },
  description:
    "Find movies, TV series, and anime matched to your mood, plot idea, or favorite titles. Natural-language discovery in English, Hindi & Hinglish, S Like similarity engine, and on-device watchlist for Android.",
  keywords: [
    "S Finder",
    "Discover What To Watch",
    "movie discovery app",
    "TV series recommendation",
    "anime finder",
    "S Like",
    "find movie by plot",
    "Hinglish movie search",
    "KAVTORS",
    "Android movie app",
  ],
  authors: [{ name: "Kunal (KAVTORS)", url: "https://kavtors.vercel.app/" }],
  creator: "KAVTORS",
  publisher: "KAVTORS",
  icons: {
    icon: [
      { url: "/images/sfinder-logo.png", type: "image/png" },
    ],
    shortcut: ["/images/sfinder-logo.png"],
    apple: [
      { url: "/images/sfinder-logo.png", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "S Finder",
    title: "S Finder — Discover What To Watch",
    description:
      "Find movies, TV series, and anime matched to your mood, plot idea, or favorite titles. Built for Android by KAVTORS.",
    images: [
      {
        url: "/images/sfinder-banner.png",
        width: 1200,
        height: 630,
        alt: "S Finder — Discover What To Watch (Movies, Series, Stories, Moods)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "S Finder — Discover What To Watch",
    description:
      "Find movies, TV series, and anime matched to your mood, plot idea, or favorite titles.",
    images: ["/images/sfinder-banner.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${plusJakartaSans.variable} dark h-full`}
    >
      <body className="min-h-full bg-[#07070A] text-[#F5F0E8] antialiased flex flex-col">
        {children}
      </body>
    </html>
  );
}
