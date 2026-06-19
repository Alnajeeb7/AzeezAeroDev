# AzeezAeroDev

A personal aerospace engineering portfolio — built as a cinematic, scroll-driven single-page site with a 3D hero sequence, animated transitions, and a dark, mission-control inspired aesthetic.

**Live site:** [azeezaerodev.space](https://azeezaerodev.space)

---

## Overview

AzeezAeroDev is the portfolio of an aerospace engineer/developer, showcasing skills, projects, and research through an immersive, motion-driven web experience rather than a static resume layout. The site opens with a 3D rocket launch sequence that transitions into a smooth-scrolling narrative across skills, projects, research, and contact sections.

## Features

- 🚀 **3D Hero Sequence** — Interactive rocket launch animation built with Three.js, transitioning into a picture-in-picture effect as the user scrolls
- 🎬 **Smooth Scroll Experience** — Powered by [Lenis](https://github.com/darkroomengineering/lenis) for buttery, physics-based scrolling
- ✨ **Motion-Driven UI** — Scroll-linked animations and transitions via [Motion](https://motion.dev) (Framer Motion's successor)
- 🧩 **Modular Sections** — About, Skills, Projects, Research, and Contact, each with reusable card and panel components
- 🎨 **Custom Dark Theme** — Mission-control inspired visual identity with Tailwind CSS v4
- ⚡ **Fast Dev/Build Pipeline** — Vite-powered for instant HMR and optimized production builds
- 📱 **Responsive Design** — Adapts across desktop and mobile viewports

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 19 + TypeScript |
| Build Tool | Vite 6 |
| Styling | Tailwind CSS v4 |
| Animation | Motion, Three.js |
| Scroll | Lenis |
| Icons | Lucide React |
| Server (optional) | Express |

## Project Structure

```
aerospace-portfolio/
├── public/              # Static assets (videos, favicon)
├── src/
│   ├── components/      # Reusable UI components (e.g. RotatingCuboid)
│   ├── App.tsx          # Main page composition & sections
│   ├── main.tsx         # App entry point
│   └── index.css        # Global styles & Tailwind config
├── index.html
├── vite.config.ts
└── package.json
```

## Sections

- **Hero** — 3D rocket launch intro with scroll-triggered pip transition
- **About** — Introduction and background
- **Skills** — Categorized technical skill groups
- **Projects** — Featured project case studies with tools and outcomes
- **Research** — Research work and publications
- **Contact** — Get in touch

## Getting Started

### Prerequisites

- Node.js (v18 or later recommended)
- npm

### Installation

```bash
git clone https://github.com/Alnajeeb7/AzeezAeroDev.git
cd AzeezAeroDev
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

### Build for Production

```bash
npm run build
```

Output is generated in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

### Type Checking

```bash
npm run lint
```

## Deployment

The production build in `dist/` is a static site and can be deployed to any static hosting provider (Vercel, Netlify, GitHub Pages, or a custom server pointed at `azeezaerodev.space`).

## License

This project is personal portfolio work. All rights reserved unless otherwise stated.

## Author

**Azeez** — Aerospace Engineering & AI/Data Science
🌐 [azeezaerodev.space](https://azeezaerodev.space)
