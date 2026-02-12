# Carlos Morett | Personal Website

A custom-built personal site focused on research, entrepreneurship, and social impact in water resilience, physics, and youth leadership.

![Website hero preview](public/images/carlos-presentation-un.jpg)

## Highlights

- Cinematic single-page portfolio with responsive layout and motion-aware animations.
- Content-driven architecture (`src/content/profile.ts`) for easy profile updates.
- Static export-ready Next.js configuration for simple hosting.
- Clean typography and custom visual system with Google Fonts + handcrafted CSS.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4 (imported and layered into custom CSS)

## Quick Start

### Prerequisites

- Node.js 20+
- npm 10+

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open `http://localhost:3000`.

### Production Build

```bash
npm run build
```

### Static Preview (same as deployment output)

```bash
npm run preview
```

### One-click Preview on Windows

Run `Preview-Website.bat` from the project root. It installs dependencies (if needed), builds the static export, then serves the site on port `3000`.

## Project Structure

```text
src/
  app/
    globals.css        # Visual system, layout, animation, responsive behavior
    layout.tsx         # Font setup and metadata
    page.tsx           # Main one-page UI
  content/
    profile.ts         # Centralized site content (bio, links, achievements)
public/images/         # Portrait and project images
```

## Content Updates

- Edit profile copy, links, metrics, and achievements in `src/content/profile.ts`.
- Update SEO/meta fields in `src/app/layout.tsx`.
- Replace or add image assets in `public/images/` and reference them from components.

## Deployment Notes

The project is configured for static export in `next.config.ts`:

- `output: "export"`
- `images.unoptimized: true`
- `trailingSlash: true`

This makes it suitable for static hosts (GitHub Pages, Netlify static publish, S3/CloudFront, etc.).
