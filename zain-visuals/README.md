# Zain Visuals — Next.js build

A real Next.js 16 (App Router) project for the Zain Visuals portfolio, built
from the editorial-style mockup. This is meant to be readable while you're
learning Next.js — every file has comments explaining *why*, not just what.

## Run it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Project structure

```
app/
  layout.tsx        Root layout — fonts, <html>/<body>, SEO metadata
  page.tsx           Homepage — just imports and orders the sections
  globals.css        Tailwind v4 theme tokens (colors, fonts) + small globals
  components/
    Header.tsx        Server Component — sticky nav
    Hero.tsx           Server Component — full-bleed intro
    About.tsx          Server Component — bio + portrait
    Services.tsx        Server Component — 6-item service grid (data-driven)
    Portfolio.tsx        Server Component — image grid
    Testimonials.tsx      Server Component — quote cards + message mockups
    CtaBanner.tsx          Server Component — booking call-to-action
    Faq.tsx                 Server Component — accordion via <details>, no JS needed
    Footer.tsx                Server Component — sitemap + contact
    WhatsappFloat.tsx          Server Component — floating contact button
    Frame.tsx                  Shared placeholder for photos (swap for next/image)
    Reveal.tsx                  Client Component — scroll-reveal animation
```

## Server vs. Client Components — the main thing to learn here

Every component in `app/` is a **Server Component by default**. That means
it renders to HTML on the server and ships **zero JavaScript** to the
browser. Most of this site — the nav, hero, about, services, portfolio,
footer — is static content, so it stays a Server Component.

Only `Reveal.tsx` has `"use client"` at the top, because it's the only piece
that needs a browser API (`IntersectionObserver`) and React state. That's
the whole rule: default to Server Components, opt into Client Components
only when you actually need interactivity, state, or browser-only APIs.

The FAQ accordion is a good example of avoiding this entirely — it uses the
native `<details>`/`<summary>` HTML elements, so it works with **no
JavaScript at all**, even though it "feels" interactive.

## Adding real photos

Replace `<Frame tag="..." />` with `next/image`:

```tsx
import Image from "next/image";

<Image
  src="/photos/hero.jpg"
  alt="Editorial shoot, Lagos"
  fill
  className="object-cover"
/>
```

`next/image` automatically resizes, lazy-loads, and serves WebP/AVIF —
handling the performance work manually written in the pure-HTML version.

## Tailwind v4 theme

Colors and fonts are defined in `app/globals.css` under `@theme inline`
instead of a `tailwind.config.js` (Tailwind v4's new CSS-based config).
Custom tokens like `--color-gold` become real utility classes automatically
— `bg-gold`, `text-gold`, `border-gold`, etc.

## Deploying

Push this to a GitHub repo, then import it at vercel.com/new — Vercel
auto-detects Next.js and deploys with zero configuration.
