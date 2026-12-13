<div align="center">

<img src="public/images/sfinder-logo.png" width="110" alt="S Finder Logo" />

# S Finder Web — Official Product Website

**The interactive Midnight Cinema web showcase for S Finder — Discover What To Watch.**

[![Live Website](https://img.shields.io/badge/Live%20Site-websfinder.vercel.app-D4AF65?style=for-the-badge&labelColor=14141A&logo=vercel&logoColor=D4AF65)](https://websfinder.vercel.app/)
[![Download on Google Play](https://img.shields.io/badge/Google%20Play-Download%20App-8F1D32?style=for-the-badge&labelColor=14141A&logo=google-play&logoColor=F5F0E8)](https://play.google.com/store/apps/details?id=com.kunal.sfinder)
[![KAVTORS](https://img.shields.io/badge/By-KAVTORS-A67521?style=for-the-badge&labelColor=14141A)](https://kavtors.vercel.app/)

[![Next.js](https://img.shields.io/badge/Next.js-16%20App%20Router-A67521?style=flat&labelColor=14141A&logo=nextdotjs&logoColor=D4AF65)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-A67521?style=flat&labelColor=14141A&logo=typescript&logoColor=D4AF65)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind%20CSS-A67521?style=flat&labelColor=14141A&logo=tailwindcss&logoColor=D4AF65)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Motion-Framer%20Motion-A67521?style=flat&labelColor=14141A&logo=framer&logoColor=D4AF65)](https://www.framer.com/motion/)
[![Privacy Policy](https://img.shields.io/badge/Route-%2Fprivacy%20Included-8F1D32?style=flat&labelColor=14141A)](https://websfinder.vercel.app/privacy)

</div>

---

## About This Website

**S Finder Web** (`websfinder.vercel.app`) is the official product portal for **S Finder — Discover What To Watch**, built by **KAVTORS**. Designed to mirror the Android app's **Midnight Cinema** identity, the site lets visitors explore S Finder's discovery experience right in the browser before downloading it on Google Play.

---

## Website Highlights

### 1. Interactive Discovery Simulator
A live, zero-latency client-side demo right on the landing page—no backend calls or exposed API keys required:
- Switch between **Discover** (mood, plot, memory, and Hinglish prompts) and **S Like** (similarity recommendations).
- Filter demo results dynamically across **All**, **Movies**, and **Series**.
- Test curated starter chips or type custom queries to preview Midnight Cinema recommendation cards with *"Why this matches"* context.

### 2. Why S Finder Comparison
A side-by-side breakdown showing how S Finder differs from traditional title-locked streaming apps—highlighting story-first search, **S Like** narrative matching, natural English/Hindi/Hinglish queries, explained recommendations, and zero-account privacy.

### 3. Six Pillars of Cinema Discovery
A responsive Bento showcase covering S Finder's core capabilities: mood/plot discovery, **S Like** similarity matching, multilingual input, smart multi-criteria filters, on-device **Watchlist** (with interactive count preview), and hands-free **Voice Search** + **Where to Watch**.

### 4. Interactive App Screen Gallery
A tabbed Midnight Cinema phone frame showcasing real Android app screenshots with smooth crossfades and a keyboard-accessible lightbox modal for full-size inspection.

### 5. Dedicated Privacy Policy Route (`/privacy`)
A standalone, statically prerendered Next.js route (`https://websfinder.vercel.app/privacy`) styled in the exact Midnight Cinema design system, detailing S Finder's zero-account commitment, transient search processing, on-device storage, and Play Store compliance.

---

## Brand Banner

<div align="center">
  <img src="public/images/sfinder-banner.png" width="760" alt="S Finder — Discover What To Watch Banner" />
</div>

---

## Design System & Tech Stack

| Area | Implementation |
| :--- | :--- |
| **Framework** | Next.js 16 (App Router, Turbopack, Static Prerendering for `/` and `/privacy`) |
| **Language & UI** | React, TypeScript, Tailwind CSS, Lucide Icons |
| **Motion** | Framer Motion (scroll reveals, simulator transitions, interactive phone switcher) |
| **Typography** | `Cinzel` (cinematic display accents) & `Plus Jakarta Sans` (UI/body copy) via `next/font/google` |
| **Color Palette** | **Midnight Cinema** — Obsidian (`#07070A` / `#0B0B0F`), Charcoal (`#14141A` / `#1B1B22`), Champagne Gold (`#E8B84B` / `#D4AF65`), Velvet Crimson (`#A81C38` / `#78303C`), Warm Ivory (`#F5F0E8`) |
| **SEO & Social** | Configured `metadataBase`, OpenGraph & Twitter cards (`/images/sfinder-banner.png`), custom app icons |
| **Deployment** | Hosted on Vercel with automated CI/CD from `main` |

---

## Project Structure

```text
WebSFinder/
├── app/
│   ├── layout.tsx          # Fonts, Midnight Cinema metadata, OpenGraph & icons
│   ├── page.tsx            # Main product landing page
│   ├── globals.css         # Midnight Cinema tokens, gold gradients & flare utilities
│   └── privacy/
│       └── page.tsx        # Dedicated /privacy policy route
├── components/
│   ├── Navbar.tsx          # Sticky glassmorphic cinema nav & mobile drawer
│   ├── HeroSection.tsx     # Split hero with gold wordmark & phone showcase
│   ├── DiscoverySimulator.tsx  # Interactive Discover / S Like web simulator
│   ├── WhySFinder.tsx      # Side-by-side differentiator comparison
│   ├── FeaturesBento.tsx   # Six Pillars of Cinema Discovery grid
│   ├── AppGallery.tsx      # Tabbed screenshot showcase & lightbox modal
│   ├── PrivacyStrip.tsx    # Privacy-first trust highlights
│   ├── FooterCta.tsx       # Final download banner
│   └── SiteFooter.tsx      # Shared brand footer & attributions
├── data/                   # Official links, simulator dataset & screenshot metadata
└── public/
    ├── images/             # S Finder logo & OpenGraph feature banner
    └── screenshots/        # Real Android app screenshots
```

---

## Running Locally

### Prerequisites
- **Node.js 18+** and **npm**

### Setup & Development

```bash
# Clone the repository
git clone [https://github.com/programmer-kunal/WebSFinder.git](https://github.com/programmer-kunal/WebSFinder.git)
cd WebSFinder

# Install dependencies
npm install

# Start the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page and [http://localhost:3000/privacy](http://localhost:3000/privacy) for the Privacy Policy.

### Verification & Production Build

```bash
# Type-check
npx tsc --noEmit

# Lint
npm run lint

# Build for production
npm run build
```

---

## Links & Support

- **Live Website:** [websfinder.vercel.app](https://websfinder.vercel.app/)
- **Privacy Policy:** [websfinder.vercel.app/privacy](https://websfinder.vercel.app/privacy)
- **Google Play Store:** [Download S Finder — Discover What To Watch](https://play.google.com/store/apps/details?id=com.kunal.sfinder)
- **Developer Brand:** [KAVTORS — Building Modern Digital Products](https://kavtors.vercel.app/)
- **Support Contact:** `kavtors7@gmail.com`

> *Note: S Finder is a movie, TV series, and anime discovery application. It helps users find titles and check where they are available; it does not host or stream full movies or TV episodes.*

---

## Copyright

**Copyright © 2026 KAVTORS (Kunal). All rights reserved.**  
*Proprietary software. No reuse, redistribution, or modification is permitted without prior written consent from the author.*
