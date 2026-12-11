# Guimaras Cultural Guide

A multi-page cultural heritage, local tourism, and festival guide for Guimaras Island Province, built with Astro, Tailwind CSS, GSAP, and Vercel.

## Routes

- `/` — destination hero, overview, landmark preview, festival preview, and route prompts
- `/landmarks` — six heritage, landmark, and natural attraction cards
- `/festivals` — four annual cultural events and visitor etiquette tips
- `/visit` — travel information and tourism inquiry form
- `/thanks` and `/error` — server-form confirmation pages

## Architecture

- `src/layouts/BaseLayout.astro` — document shell, theme boot, header, footer, and animation entry
- `src/components/` — reusable header, footer, section, page banner, cards, and contact form
- `src/data/` — structured landmark and festival arrays
- `src/scripts/animations.js` — page-safe GSAP and ScrollTrigger motion
- `src/pages/api/contact.js` — server-side validated Resend endpoint

## Local setup

```sh
npm install
npm run dev
```

Node 22.23.4 or newer is required.

## Environment variables

Copy `.env.example` to `.env` for local contact-form testing:

```sh
cp .env.example .env
```

Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL`, and `CONTACT_TO_EMAIL` in `.env` and in the Vercel Project Settings. Never commit real secrets.

## Production

```sh
npm run build
```

The project uses `@astrojs/vercel` with server output. The contact endpoint is intentionally not prerendered.

## Quality checks

- Responsive mobile navigation and layouts
- Persistent localStorage dark mode
- Reduced-motion GSAP guard
- Server-side form validation and hidden honeypot
- Semantic landmarks, headings, labels, and navigation
