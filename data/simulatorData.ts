export type SimulatorMode = "discover" | "slike";
export type MediaFilter = "All" | "Movies" | "Series";

export interface DemoTitle {
  id: string;
  title: string;
  year: string;
  mediaType: "Movie" | "Series";
  subType?: "Anime" | "Film" | "Series";
  rating: string;
  genres: string[];
  whyMatches: string;
  keywords: string[];
  slikeSeed?: string;
}

export const DISCOVER_CHIPS = [
  "A linguist tries to decode an alien language",
  "Time Loop",
  "Ek mind-bending suspense thriller jisme unexpected twist ho",
  "Heist Mastermind",
  "Plane crash survivors on a mysterious island",
] as const;

export const SLIKE_CHIPS = [
  "Dark",
  "Inception",
  "KGF: Chapter 1",
  "Breaking Bad",
  "Death Note",
] as const;

const DISCOVER_CHIP_RESULTS: Record<string, DemoTitle[]> = {
  "a linguist tries to decode an alien language": [
    {
      id: "arrival",
      title: "Arrival",
      year: "2016",
      mediaType: "Movie",
      rating: "7.9",
      genres: ["Sci-Fi", "Drama", "Mystery"],
      whyMatches:
        "Follows linguistics professor Louise Banks as she deciphers non-linear alien symbols to prevent global conflict.",
      keywords: ["linguist", "alien", "language", "decode", "sci-fi", "first contact", "memory"],
    },
    {
      id: "contact",
      title: "Contact",
      year: "1997",
      mediaType: "Movie",
      rating: "7.5",
      genres: ["Sci-Fi", "Mystery", "Drama"],
      whyMatches:
        "A SETI scientist decodes a layered extraterrestrial signal containing blueprints and hidden mathematical language.",
      keywords: ["alien", "signal", "decode", "language", "space", "sci-fi"],
    },
    {
      id: "3-body-problem",
      title: "3 Body Problem",
      year: "2024",
      mediaType: "Series",
      rating: "7.5",
      genres: ["Sci-Fi", "Mystery", "Thriller"],
      whyMatches:
        "Scientists unravel an enigmatic alien communication system and a countdown that breaks the laws of physics.",
      keywords: ["alien", "science", "mystery", "decode", "countdown", "sci-fi"],
    },
    {
      id: "pluribus-the-expanse",
      title: "The Expanse",
      year: "2015",
      mediaType: "Series",
      rating: "8.5",
      genres: ["Sci-Fi", "Drama", "Mystery"],
      whyMatches:
        "Traces humanity's attempt to understand a mysterious alien protomolecule reshaping the solar system.",
      keywords: ["alien", "space", "mystery", "sci-fi", "conspiracy"],
    },
  ],
  "time loop": [
    {
      id: "edge-of-tomorrow",
      title: "Edge of Tomorrow",
      year: "2014",
      mediaType: "Movie",
      rating: "7.9",
      genres: ["Action", "Sci-Fi", "Adventure"],
      whyMatches:
        "A soldier relives the same brutal alien invasion day after every death, using each loop to master the battlefield.",
      keywords: ["time loop", "sci-fi", "action", "repeat", "war"],
    },
    {
      id: "palm-springs",
      title: "Palm Springs",
      year: "2020",
      mediaType: "Movie",
      rating: "7.4",
      genres: ["Comedy", "Sci-Fi", "Romance"],
      whyMatches:
        "Two wedding guests get trapped in an endless desert time loop, turning existential repetition into sharp dark comedy.",
      keywords: ["time loop", "wedding", "comedy", "repeat"],
    },
    {
      id: "russian-doll",
      title: "Russian Doll",
      year: "2019",
      mediaType: "Series",
      rating: "7.7",
      genres: ["Mystery", "Comedy", "Drama"],
      whyMatches:
        "A woman dies repeatedly on the night of her 36th birthday, piecing together clues to break the cycle.",
      keywords: ["time loop", "mystery", "new york", "repeat", "birthday"],
    },
    {
      id: "steins-gate",
      title: "Steins;Gate",
      year: "2011",
      mediaType: "Series",
      subType: "Anime",
      rating: "8.8",
      genres: ["Anime", "Sci-Fi", "Thriller"],
      whyMatches:
        "An eccentric lab accidentally sends messages into the past, triggering desperate time-loop resets to save a friend.",
      keywords: ["time loop", "time travel", "anime", "sci-fi", "thriller"],
    },
  ],
  "ek mind-bending suspense thriller jisme unexpected twist ho": [
    {
      id: "andhadhun",
      title: "Andhadhun",
      year: "2018",
      mediaType: "Movie",
      rating: "8.2",
      genres: ["Thriller", "Crime", "Mystery"],
      whyMatches:
        "A seemingly blind pianist becomes entangled in a high-stakes murder, delivering razor-sharp reversals until the final frame.",
      keywords: ["hinglish", "hindi", "twist", "suspense", "thriller", "mind-bending", "piano", "murder"],
    },
    {
      id: "shutter-island",
      title: "Shutter Island",
      year: "2010",
      mediaType: "Movie",
      rating: "8.2",
      genres: ["Mystery", "Thriller", "Psychological"],
      whyMatches:
        "A U.S. Marshal's investigation at a remote psychiatric facility unravels into one of cinema's sharpest psychological twists.",
      keywords: ["twist", "suspense", "thriller", "mind-bending", "island", "psychological"],
    },
    {
      id: "severance",
      title: "Severance",
      year: "2022",
      mediaType: "Series",
      rating: "8.7",
      genres: ["Sci-Fi", "Thriller", "Mystery"],
      whyMatches:
        "Employees surgically split their work and personal memories—until eerie clues reveal what the company is really hiding.",
      keywords: ["mind-bending", "suspense", "twist", "mystery", "thriller", "memory", "office"],
    },
    {
      id: "drishyam",
      title: "Drishyam",
      year: "2015",
      mediaType: "Movie",
      rating: "8.2",
      genres: ["Crime", "Drama", "Thriller"],
      whyMatches:
        "A devoted father constructs an airtight alibi after a sudden tragedy, turning cat-and-mouse interrogation into pure suspense.",
      keywords: ["hindi", "hinglish", "suspense", "thriller", "twist", "family", "crime"],
    },
  ],
  "heist mastermind": [
    {
      id: "money-heist",
      title: "Money Heist (La Casa de Papel)",
      year: "2017",
      mediaType: "Series",
      rating: "8.2",
      genres: ["Crime", "Thriller", "Action"],
      whyMatches:
        "The Professor orchestrates an audacious multi-day siege on Spain's Royal Mint with contingency plans for every move.",
      keywords: ["heist", "mastermind", "robbery", "professor", "crime", "bank"],
    },
    {
      id: "oceans-eleven",
      title: "Ocean's Eleven",
      year: "2001",
      mediaType: "Movie",
      rating: "7.7",
      genres: ["Crime", "Thriller", "Comedy"],
      whyMatches:
        "Danny Ocean recruits an elite crew of specialists for a razor-timed simultaneous heist across three Las Vegas casinos.",
      keywords: ["heist", "mastermind", "casino", "crew", "robbery"],
    },
    {
      id: "lupin",
      title: "Lupin",
      year: "2021",
      mediaType: "Series",
      rating: "7.5",
      genres: ["Crime", "Mystery", "Action"],
      whyMatches:
        "Inspired by gentleman thief Arsène Lupin, Assane Diop pulls off sleek, misdirection-driven heists across Paris.",
      keywords: ["heist", "mastermind", "paris", "thief", "mystery"],
    },
    {
      id: "inside-man",
      title: "Inside Man",
      year: "2006",
      mediaType: "Movie",
      rating: "7.6",
      genres: ["Crime", "Mystery", "Thriller"],
      whyMatches:
        "A meticulous bank robber outmaneuvers an NYPD negotiator in a hostage standoff where nothing is what it seems.",
      keywords: ["heist", "mastermind", "bank", "hostage", "twist"],
    },
  ],
  "plane crash survivors on a mysterious island": [
    {
      id: "lost",
      title: "Lost",
      year: "2004",
      mediaType: "Series",
      rating: "8.3",
      genres: ["Mystery", "Adventure", "Drama"],
      whyMatches:
        "Survivors of Oceanic Flight 815 discover a shifting tropical island packed with hatches, smoke monsters, and tangled fates.",
      keywords: ["plane crash", "survivors", "island", "mysterious", "mystery"],
    },
    {
      id: "yellowjackets",
      title: "Yellowjackets",
      year: "2021",
      mediaType: "Series",
      rating: "7.8",
      genres: ["Thriller", "Mystery", "Drama"],
      whyMatches:
        "A championship girls' soccer team survives a wilderness plane crash, splitting between feral survival and adult secrets.",
      keywords: ["plane crash", "survivors", "wilderness", "mystery", "thriller"],
    },
    {
      id: "cast-away",
      title: "Cast Away",
      year: "2000",
      mediaType: "Movie",
      rating: "7.8",
      genres: ["Adventure", "Drama"],
      whyMatches:
        "After a cargo plane crashes in the Pacific, one survivor must adapt to total isolation on an uninhabited island.",
      keywords: ["plane crash", "island", "survival", "isolation"],
    },
    {
      id: "the-wilds",
      title: "The Wilds",
      year: "2020",
      mediaType: "Series",
      rating: "7.3",
      genres: ["Adventure", "Drama", "Mystery"],
      whyMatches:
        "Teens stranded on a remote island after a plane crash soon realize their survival is part of a hidden social experiment.",
      keywords: ["plane crash", "island", "survivors", "mystery", "experiment"],
    },
  ],
};

const SLIKE_CHIP_RESULTS: Record<string, DemoTitle[]> = {
  dark: [
    {
      id: "1899",
      title: "1899",
      year: "2022",
      mediaType: "Series",
      rating: "7.3",
      genres: ["Mystery", "Sci-Fi", "Thriller"],
      whyMatches:
        "From Dark's creators: same brooding dread, puzzle-box mythology, and interlocking character secrets aboard a lost steamship.",
      keywords: ["dark", "mystery", "puzzle", "sci-fi", "time"],
      slikeSeed: "Dark",
    },
    {
      id: "predestination",
      title: "Predestination",
      year: "2014",
      mediaType: "Movie",
      rating: "7.4",
      genres: ["Sci-Fi", "Thriller", "Mystery"],
      whyMatches:
        "Shares Dark's closed causal loops and mind-bending family paradoxes packed into a tight, atmospheric sci-fi thriller.",
      keywords: ["dark", "time travel", "paradox", "twist", "sci-fi"],
      slikeSeed: "Dark",
    },
    {
      id: "mr-robot",
      title: "Mr. Robot",
      year: "2015",
      mediaType: "Series",
      rating: "8.5",
      genres: ["Crime", "Drama", "Thriller"],
      whyMatches:
        "Matches Dark's bleak, hypnotic tone, unreliable perception, and meticulously plotted reveals across four seasons.",
      keywords: ["dark", "psychological", "thriller", "conspiracy"],
      slikeSeed: "Dark",
    },
    {
      id: "coherence",
      title: "Coherence",
      year: "2013",
      mediaType: "Movie",
      rating: "7.2",
      genres: ["Mystery", "Sci-Fi", "Thriller"],
      whyMatches:
        "A dinner party fractures across parallel realities during a comet pass—compact, eerie, and built for puzzle-lovers.",
      keywords: ["dark", "parallel", "mystery", "mind-bending"],
      slikeSeed: "Dark",
    },
  ],
  inception: [
    {
      id: "tenet",
      title: "Tenet",
      year: "2020",
      mediaType: "Movie",
      rating: "7.3",
      genres: ["Action", "Sci-Fi", "Thriller"],
      whyMatches:
        "Christopher Nolan's espionage puzzle swaps dream layers for inverted time, delivering the same sleek heist-like scale.",
      keywords: ["inception", "nolan", "time", "sci-fi", "heist"],
      slikeSeed: "Inception",
    },
    {
      id: "paprika",
      title: "Paprika",
      year: "2006",
      mediaType: "Movie",
      subType: "Anime",
      rating: "7.7",
      genres: ["Anime", "Sci-Fi", "Mystery"],
      whyMatches:
        "A direct thematic cousin to Inception—a stolen device lets therapists enter dreams before reality and nightmares collide.",
      keywords: ["inception", "dreams", "anime", "sci-fi", "mind-bending"],
      slikeSeed: "Inception",
    },
    {
      id: "dark-matter",
      title: "Dark Matter",
      year: "2024",
      mediaType: "Series",
      rating: "7.7",
      genres: ["Sci-Fi", "Thriller", "Drama"],
      whyMatches:
        "A physicist is abducted into an alternate version of his own life, blending high-concept rules with emotional stakes.",
      keywords: ["inception", "multiverse", "sci-fi", "thriller"],
      slikeSeed: "Inception",
    },
    {
      id: "shutter-island-slike",
      title: "Shutter Island",
      year: "2010",
      mediaType: "Movie",
      rating: "8.2",
      genres: ["Mystery", "Thriller"],
      whyMatches:
        "Shares Inception's psychological labyrinth and Leonardo DiCaprio's fractured reality anchored by a haunting twist.",
      keywords: ["inception", "twist", "psychological", "mystery"],
      slikeSeed: "Inception",
    },
  ],
  "kgf: chapter 1": [
    {
      id: "salaar",
      title: "Salaar: Part 1 – Ceasefire",
      year: "2023",
      mediaType: "Movie",
      rating: "6.6",
      genres: ["Action", "Crime", "Drama"],
      whyMatches:
        "Directed by Prashanth Neel with the same mythic world-building, coal-dark palette, and high-octane elevation scenes.",
      keywords: ["kgf", "action", "mass", "prashanth neel", "gangster"],
      slikeSeed: "KGF: Chapter 1",
    },
    {
      id: "pushpa",
      title: "Pushpa: The Rise",
      year: "2021",
      mediaType: "Movie",
      rating: "7.6",
      genres: ["Action", "Crime", "Drama"],
      whyMatches:
        "Follows a fearless underdog rising from labor to syndicate dominance with swagger, grit, and memorable confrontations.",
      keywords: ["kgf", "underdog", "syndicate", "action", "mass"],
      slikeSeed: "KGF: Chapter 1",
    },
    {
      id: "mirzapur",
      title: "Mirzapur",
      year: "2018",
      mediaType: "Series",
      rating: "8.5",
      genres: ["Crime", "Action", "Thriller"],
      whyMatches:
        "Raw power struggles, ruthless empire-building, and high-stakes territorial warfare in an intense Indian crime saga.",
      keywords: ["kgf", "crime", "empire", "gangster", "hindi"],
      slikeSeed: "KGF: Chapter 1",
    },
    {
      id: "vikram",
      title: "Vikram",
      year: "2022",
      mediaType: "Movie",
      rating: "8.3",
      genres: ["Action", "Thriller", "Crime"],
      whyMatches:
        "Propulsive score, larger-than-life heroics, and an interlocking syndicate war that rewards theatrical action fans.",
      keywords: ["kgf", "action", "thriller", "syndicate"],
      slikeSeed: "KGF: Chapter 1",
    },
  ],
  "breaking bad": [
    {
      id: "better-call-saul",
      title: "Better Call Saul",
      year: "2015",
      mediaType: "Series",
      rating: "9.0",
      genres: ["Crime", "Drama"],
      whyMatches:
        "The essential companion piece—same meticulous cinematography, moral descent, and razor-sharp character tension.",
      keywords: ["breaking bad", "cartel", "crime", "drama", "lawyer"],
      slikeSeed: "Breaking Bad",
    },
    {
      id: "ozark",
      title: "Ozark",
      year: "2017",
      mediaType: "Series",
      rating: "8.5",
      genres: ["Crime", "Drama", "Thriller"],
      whyMatches:
        "An ordinary financial planner launders cartel millions in the Missouri Ozarks, escalating every season like Walter White's empire.",
      keywords: ["breaking bad", "money laundering", "cartel", "crime", "family"],
      slikeSeed: "Breaking Bad",
    },
    {
      id: "narcos",
      title: "Narcos",
      year: "2015",
      mediaType: "Series",
      rating: "8.7",
      genres: ["Crime", "Drama", "Biography"],
      whyMatches:
        "Chronicles the rise and fall of drug empires and relentless DEA pursuit with taut, documentary-like momentum.",
      keywords: ["breaking bad", "cartel", "dea", "crime"],
      slikeSeed: "Breaking Bad",
    },
    {
      id: "nightcrawler",
      title: "Nightcrawler",
      year: "2014",
      mediaType: "Movie",
      rating: "7.8",
      genres: ["Crime", "Drama", "Thriller"],
      whyMatches:
        "Captures the chilling ambition and ethical decay of an anti-hero who discovers how profitable crossing the line can be.",
      keywords: ["breaking bad", "anti-hero", "crime", "ambition"],
      slikeSeed: "Breaking Bad",
    },
  ],
  "death note": [
    {
      id: "code-geass",
      title: "Code Geass: Lelouch of the Rebellion",
      year: "2006",
      mediaType: "Series",
      subType: "Anime",
      rating: "8.7",
      genres: ["Anime", "Sci-Fi", "Thriller"],
      whyMatches:
        "A brilliant strategist gains a supernatural power of absolute obedience, mirroring Light Yagami's high-stakes mind games.",
      keywords: ["death note", "anime", "genius", "mind games", "anti-hero"],
      slikeSeed: "Death Note",
    },
    {
      id: "monster",
      title: "Monster",
      year: "2004",
      mediaType: "Series",
      subType: "Anime",
      rating: "8.7",
      genres: ["Anime", "Mystery", "Psychological"],
      whyMatches:
        "A gripping psychological cat-and-mouse chase across Europe between a moral surgeon and a chillingly charismatic killer.",
      keywords: ["death note", "anime", "psychological", "cat and mouse", "thriller"],
      slikeSeed: "Death Note",
    },
    {
      id: "psycho-pass",
      title: "Psycho-Pass",
      year: "2012",
      mediaType: "Series",
      subType: "Anime",
      rating: "8.2",
      genres: ["Anime", "Sci-Fi", "Crime"],
      whyMatches:
        "Explores justice, morality, and a duel of wits between detectives and a mastermind who can't be judged by the system.",
      keywords: ["death note", "anime", "crime", "justice", "mind games"],
      slikeSeed: "Death Note",
    },
    {
      id: "oldboy",
      title: "Oldboy",
      year: "2003",
      mediaType: "Movie",
      rating: "8.3",
      genres: ["Mystery", "Thriller", "Drama"],
      whyMatches:
        "A dark, obsessive puzzle of vengeance and psychological manipulation for fans of ruthless cat-and-mouse storytelling.",
      keywords: ["death note", "thriller", "mystery", "psychological"],
      slikeSeed: "Death Note",
    },
  ],
};

// Deduplicated master pool for free-text custom queries
const ALL_CATALOG_ITEMS: DemoTitle[] = Array.from(
  new Map(
    [
      ...Object.values(DISCOVER_CHIP_RESULTS).flat(),
      ...Object.values(SLIKE_CHIP_RESULTS).flat(),
    ].map((item) => [item.title, item])
  ).values()
);

export function searchSimulator(
  mode: SimulatorMode,
  rawQuery: string,
  mediaFilter: MediaFilter
): { items: DemoTitle[]; isExactChip: boolean } {
  const normalized = rawQuery.trim().toLowerCase();
  const sourceMap = mode === "discover" ? DISCOVER_CHIP_RESULTS : SLIKE_CHIP_RESULTS;

  const filterByMedia = (list: DemoTitle[]) => {
    if (mediaFilter === "All") return list;
    if (mediaFilter === "Movies") return list.filter((i) => i.mediaType === "Movie");
    return list.filter((i) => i.mediaType === "Series");
  };

  if (!normalized) {
    const defaultKey = mode === "discover"
      ? "a linguist tries to decode an alien language"
      : "dark";
    return {
      items: filterByMedia(sourceMap[defaultKey] ?? []),
      isExactChip: true,
    };
  }

  // Exact or close chip match
  if (sourceMap[normalized]) {
    return {
      items: filterByMedia(sourceMap[normalized]),
      isExactChip: true,
    };
  }

  // Check if query starts with or matches a chip title
  const chipMatch = Object.keys(sourceMap).find(
    (key) => key.includes(normalized) || normalized.includes(key)
  );
  if (chipMatch) {
    return {
      items: filterByMedia(sourceMap[chipMatch]),
      isExactChip: true,
    };
  }

  // Free-text token scoring across catalog
  const tokens = normalized
    .split(/\s+/)
    .filter((t) => t.length > 1);

  const scored = ALL_CATALOG_ITEMS.map((item) => {
    let score = 0;
    const haystack = [
      item.title,
      item.whyMatches,
      ...item.genres,
      ...item.keywords,
      item.subType ?? "",
      item.slikeSeed ?? "",
    ]
      .join(" ")
      .toLowerCase();

    for (const token of tokens) {
      if (item.title.toLowerCase().includes(token)) score += 5;
      if (item.genres.some((g) => g.toLowerCase().includes(token))) score += 3;
      if (haystack.includes(token)) score += 2;
    }
    return { item, score };
  })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);

  if (scored.length > 0) {
    return {
      items: filterByMedia(scored).slice(0, 4),
      isExactChip: false,
    };
  }

  // Fallback curated picks when a totally novel phrase is typed
  const fallback = ALL_CATALOG_ITEMS.slice(0, 4);
  return {
    items: filterByMedia(fallback),
    isExactChip: false,
  };
}
