# Gowthaman — Cinematic Full Stack Developer Portfolio

A cinematic, editorial motion-design portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **GSAP** (`ScrollTrigger`, `DrawSVGPlugin`, `MotionPathPlugin`), and **Lenis**.

## Features

- **11-Scene Centralized GSAP Master Timeline** (~28.8s) with **Autoplay** and **Scroll-Controlled** modes, plus **Play/Pause**, **Replay**, and **Skip** controls.
- **Exact Portrait Vector Animation**: Uses the supplied `portrait-outline.svg` / `portrait-filled.svg` vector path for both the purple stroke-draw stage (with virtual `Pen P` cursor and anchor points) and the solid black fill stage, followed by synchronized dual-layer portrait text masking.
- **Interactive Functionality Toggle**: Supports both scripted virtual-cursor activation and genuine mouse, touch, and keyboard interaction when paused/manual.
- **7 Services & 7 Workflow Stages**: Alternating light/purple service showcase with hand-drawn SVG underlines and horizontally connected Bezier workflow pills.
- **Portfolio Sections**: About, Services, Technical Stack (23 technologies across 6 categories), Development Process, Creare Mind showcase, and Contact.
- **Centralized Configuration**: Update identity, social links, services, skills, workflow, or enable future sections (Projects, Certifications, Awards) in `src/data/portfolio.ts` without modifying animation code.

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Production Build

```bash
npm run build
```

## Visual & E2E Testing (Playwright)

```bash
npx playwright test
```

## Deployment (Vercel)

The repository includes `vercel.json` configured for static Vite deployment (`dist/`). Connect the repository to Vercel or run `vercel --prod`.
