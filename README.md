# JG University — Landing Page

A modern, visually stunning university landing page built with **Next.js 14**, **Tailwind CSS**, and **Framer Motion**.

## ✨ Features

- **Particle canvas** background with animated network connections
- **Typewriter effect** cycling through Innovation, Excellence, Leadership, Future
- **Orbital ring** visual with floating stat cards
- **Framer Motion** animations — staggered hero entrance, scroll-triggered sections, tab transitions, testimonial cross-fades
- **Scrolling marquee** with university stats
- **Application form** with success state
- **Fully responsive** — mobile hamburger menu, adaptive layouts
- **Accessible** — ARIA labels, focus rings, semantic HTML throughout
- Dark theme with gold & teal accent palette

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| Next.js 14 (App Router) | Framework |
| TypeScript | Type safety |
| Tailwind CSS 3 | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |

## 📁 Project Structure

```
app/
├── globals.css          # fonts, keyframes, custom utilities
├── layout.tsx           # root layout + metadata
├── page.tsx             # page assembly
└── components/
    ├── Navbar.tsx        # fixed nav with glass scroll effect
    ├── Hero.tsx          # particle canvas + typewriter + orbital ring
    ├── About.tsx         # chancellor quote card
    ├── Programs.tsx      # 4-tab program switcher
    ├── Strengths.tsx     # feature cards + marquee
    ├── Campus.tsx        # facilities + clubs + placements
    ├── Testimonials.tsx  # auto-rotating carousel
    ├── CTA.tsx           # application form
    └── Footer.tsx        # 4-column footer
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗 Build for Production

```bash
npm run build
npm start
```

## 🎨 Design System

- **Background:** `#0A0A0F` (deep ink black)
- **Gold accent:** `#ECC94B` / `#D4A017`
- **Teal accent:** `#4ECDC4` / `#26A69A`
- **Display font:** Playfair Display
- **Body font:** DM Sans
- **Mono font:** JetBrains Mono
