# Golden Circle Holdings LLC

A modern real estate investment website for **Golden Circle Holdings LLC**, a Cleveland-based real estate investment firm specializing in revitalizing communities through strategic property acquisition, renovation, and resale.

![Next.js](https://img.shields.io/badge/Next.js-16.1.1-000000?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?logo=tailwindcss)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)

## Overview

This site serves as the digital presence for Golden Circle Holdings, showcasing:

- **Featured properties** — completed renovations and available listings
- **Current renovation projects** — real-time transparency on active transformations (Shadeland Ave, Gallup Ave, Mountview Ave)
- **Detailed property pages** — descriptions, gallery images, features, and status for each investment
- **Company stats** — key metrics that demonstrate the firm's track record and impact
- **Virtual property tours** — immersive walkthroughs of featured renovations

## Built With

| Technology | Purpose |
|---|---|
| [Next.js 16](https://nextjs.org) | React framework with App Router |
| [React 19](https://react.dev) | UI component library |
| [TypeScript](https://typescriptlang.org) | Type-safe development |
| [Tailwind CSS 4](https://tailwindcss.com) | Utility-first styling |
| [Radix UI](https://radix-ui.com) | Accessible, unstyled primitives (Navigation Menu, Dialog, Aspect Ratio, Slot) |
| [Lucide React](https://lucide.dev) | Icon library |
| [shadcn/ui](https://ui.shadcn.com) | Component system (Button, Card, Badge, Input, Sheet) |

## Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: 20 LTS)
- **npm**, **pnpm**, **yarn**, or **bun**

### Install

```bash
npm install
# or
pnpm install
```

### Development

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the site.

### Build

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
goldencircleholdings/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx          # Root layout (Navbar + Footer + Poppins font)
│   ├── page.tsx            # Home page (Hero, Properties, Stats)
│   ├── globals.css         # Global styles
│   └── properties/
│       └── [slug]/page.tsx # Individual property detail pages
├── components/             # Reusable UI components
│   ├── ui/                 # shadcn/ui primitives
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── badge.tsx
│   │   ├── input.tsx
│   │   ├── sheet.tsx
│   │   ├── navigation-menu.tsx
│   │   └── aspect-ratio.tsx
│   ├── Hero.tsx            # Landing hero section
│   ├── Navbar.tsx          # Top navigation bar
│   ├── Footer.tsx          # Site footer
│   ├── PropertyGrid.tsx    # Property listings grid
│   └── Stats.tsx           # Company statistics section
├── lib/
│   ├── properties.ts       # Property data model & content
│   └── utils.ts            # Utility functions (cn helper)
├── public/                 # Static assets (images, favicon)
│   └── images/             # Property images
└── node_modules/
```

## Deployment

The site can be deployed on any platform that supports Next.js:

- **[Vercel](https://vercel.com)** — recommended, zero-config
- **Netlify** — with Next.js plugin
- **Docker** — custom containerized deployment

## License

All rights reserved. This project is proprietary to Golden Circle Holdings LLC.
