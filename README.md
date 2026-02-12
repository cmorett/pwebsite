<div align="center">
  <h1>Carlos Morett | Personal Website</h1>
  <p><strong>AI for Water Resilience | Physics Research | Youth-Led Impact</strong></p>
  <p>
    <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16 badge" />
    <img src="https://img.shields.io/badge/React-19-1e293b?style=for-the-badge&logo=react" alt="React 19 badge" />
    <img src="https://img.shields.io/badge/TypeScript-5-1f5b9d?style=for-the-badge&logo=typescript" alt="TypeScript 5 badge" />
    <img src="https://img.shields.io/badge/Tailwind-4-0b7c8b?style=for-the-badge&logo=tailwindcss" alt="Tailwind 4 badge" />
  </p>
</div>

<p align="center">
  <img src="public/images/carlos-presentation-un.jpg" alt="Carlos Morett presenting at an international event" width="920" />
</p>

## Overview

This repository contains a high-polish, single-page portfolio built to present technical work and public-impact leadership with a clear visual identity. The site combines bold typography, motion-aware interactions, and content-driven architecture for easy updates.

## What Makes It Distinct

- Handcrafted visual system in `src/app/globals.css` with layered gradients, animated ambient effects, and responsive sections.
- Content-first data model in `src/content/profile.ts` so profile details can be updated without rewriting components.
- Static-export configuration for frictionless deployment to static hosting platforms.
- Balanced motion design with `prefers-reduced-motion` support.

## Visual Preview

| Hero Portrait | International Stage |
| --- | --- |
| ![Hero portrait](public/images/carlos-portrait.png) | ![Presentation image](public/images/carlos-presentation-un.jpg) |

## Tech Stack

| Layer | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router) |
| UI | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS v4 + custom CSS system |
| Runtime | Node.js 20+ |

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Build static production output |
| `npm run start` | Serve the built `out/` directory on port `3000` |
| `npm run preview` | Build and serve in one step |
| `npm run lint` | Run ESLint checks |

Windows shortcut:

- Run `Preview-Website.bat` to install deps (if needed), build, and preview locally.

## Content Editing Guide

| Change Type | File |
| --- | --- |
| Bio, links, achievements, metrics | `src/content/profile.ts` |
| SEO metadata and social cards | `src/app/layout.tsx` |
| Layout, sections, components | `src/app/page.tsx` |
| Color system, typography, motion | `src/app/globals.css` |
| Static assets | `public/images/` |

## Project Map

```text
src/
  app/
    globals.css
    layout.tsx
    page.tsx
  content/
    profile.ts
public/
  images/
next.config.ts
Preview-Website.bat
```

## Deployment

`next.config.ts` is optimized for static hosting:

- `output: "export"`
- `images.unoptimized: true`
- `trailingSlash: true`

Compatible with GitHub Pages, Netlify static publish, S3/CloudFront, and similar static targets.

