# AetherDev Public Website Dashboard

## Overview
A public-facing single-page website dashboard for the AetherDev ecosystem, centered around Hawk Eye the Rapper and The Five Branches creative/spiritual framework.

## Architecture
- **Frontend**: React + TypeScript + Vite (located in `aetherdev-dashboard/`)
- **Styling**: Tailwind CSS v4 with `@tailwindcss/vite` plugin, Google Fonts (Cinzel, Manrope, Space Mono)
- **Animation**: Framer Motion for scroll-triggered animations
- **Icons**: Lucide React

## Project Structure
```
aetherdev-dashboard/
  src/
    components/
      sections/
        Hero.tsx         - Hero section with background image and tagline
        Branches.tsx     - Six branch cards with sub-site listings
        Mixtape.tsx      - Music archive with track listings
        Atlas.tsx        - AetherAtlas placeholder teaser
      ui/
        Layout.tsx       - Navigation + footer wrapper
    assets/              - Generated background images (PNG)
    App.tsx              - Root component
    index.css            - Tailwind v4 + custom CSS
    main.tsx             - Entry point
  vite.config.ts         - Vite config with port 5000
  tailwind.config.js     - Tailwind theme config (extended)
  index.html             - HTML template with Google Fonts
thefivebranches/         - Existing branch content (Astro sites)
aetheratlas/             - AetherAtlas placeholder
media/                   - Media assets
```

## Running the App
Workflow: "Start application" — runs `cd aetherdev-dashboard && npm run dev` on port 5000.

## Design Aesthetic
- Dark background (#0f0f0f), light text (#f9f9f9)
- Orange accent (#f97316) for highlights
- Cinzel serif for headings (mystical weight)
- Manrope sans-serif for body
- Space Mono for labels/metadata

## Five Branches
1. Expression (hawk_eye) — Hawk Eye & Reincarnated2Resist — The Two-Tree Trunk
2. Resistance (reincarnated2resist) — The Flame of Reincarnated2Resist
3. Intelligence (omniversal_core) — The Omniversal Core
4. Liberation (ascension) — The Ascension Pathway
5. Initiation (sacred_fire) — The Sacred Fire of Becoming
6. Community (tribe) — The Living Pulse of the Tribe

## Mixtape Sessions
- Vol. 1: Full Disclosure — 15 tracks listed
- Vol. 2: Behold A Pale Horse — TBA
- Vol. 3: Milabs — TBA
