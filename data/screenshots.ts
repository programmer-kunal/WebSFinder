export interface AppScreen {
  id: string;
  label: string;
  title: string;
  caption: string;
  src: string;
  badge: string;
}

export const APP_SCREENS: AppScreen[] = [
  {
    id: "home",
    label: "Home",
    title: "Curated Midnight Cinema Home",
    caption:
      "Jump straight into Discover, S Like, or your personal Watchlist with zero account walls or clutter.",
    src: "/screenshots/HomeScreen.jpeg",
    badge: "Home Experience",
  },
  {
    id: "discover-en",
    label: "Discover (English)",
    title: "Plot, Mood & Memory Search",
    caption:
      "Type a vague scene, twist, or genre vibe in plain English and get ranked matches with tailored reasons.",
    src: "/screenshots/DiscoverInEnglish.jpeg",
    badge: "Natural Language",
  },
  {
    id: "discover-hinglish",
    label: "Discover (Hinglish)",
    title: "English, Hindi & Hinglish Ready",
    caption:
      "Search the way you actually talk—typo-tolerant understanding for Hindi & Hinglish queries without switching keyboards.",
    src: "/screenshots/DiscoverInOwnLanguage.jpeg",
    badge: "Multilingual AI",
  },
  {
    id: "filters",
    label: "Smart Filters",
    title: "Precision Multi-Criteria Filtering",
    caption:
      "Narrow down results instantly by Movies, Series, Genre, and Country of Origin to match tonight's mood.",
    src: "/screenshots/Filters.jpeg",
    badge: "Fine-Grained Control",
  },
  {
    id: "slike",
    label: "S Like",
    title: "S Like Similarity Engine",
    caption:
      "Start from any movie, series, or anime you loved and uncover titles with matching pacing, tone, and storytelling.",
    src: "/screenshots/S Like.jpeg",
    badge: "Next Obsession",
  },
  {
    id: "watchlist",
    label: "Watchlist",
    title: "On-Device To Watch & Watched",
    caption:
      "Track titles you want to watch or have already finished—saved locally on your Android device with instant tab counts.",
    src: "/screenshots/Watchlist.jpeg",
    badge: "Private & Local",
  },
];
