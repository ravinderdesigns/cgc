# Chandigarh Group of Colleges, Landran — Homepage Redesign Prototype

A lightweight, editorial, high-performance Next.js + TypeScript + Tailwind CSS + GSAP ScrollTrigger prototype for the CGC Landran homepage (`https://www.cgc.edu.in/`).

## Stack & Architecture

- **Framework:** Next.js 15 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + design tokens in `src/app/globals.css`
- **Motion System:** GSAP + ScrollTrigger (`src/lib/animations.ts`), pure CSS transforms for marquee, native CSS scroll-snap for mobile galleries, and full `prefers-reduced-motion` support
- **Content Separation:** All verified copy, URLs, statistics, programs, institutions, testimonials, and media paths live in `src/data/cgcData.ts` for easy future CMS integration.

## Scripts

```bash
npm run dev     # Development server
npm run build   # Production build
npm run start   # Serve production build
```
