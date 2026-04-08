# Sanjana Nukala — Portfolio

Personal portfolio site built with Next.js 14, Tailwind CSS, and Framer Motion.

## Stack

| Layer      | Choice                    |
|------------|---------------------------|
| Framework  | Next.js 14 (App Router)   |
| Styling    | Tailwind CSS + CSS vars   |
| Animation  | Framer Motion             |
| Fonts      | DM Sans, Instrument Serif, JetBrains Mono (Google Fonts) |
| Deploy     | Vercel                    |

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project structure

```
app/
  page.tsx                  # Home
  work/
    page.tsx                # Work grid (filterable)
    [slug]/page.tsx         # Case study template
  about/page.tsx
  playground/page.tsx
  design-system/page.tsx

components/
  layout/   Nav, Footer
  sections/ Hero, FeaturedWork
  ui/       ProjectCard, Tag, FadeUp, CustomCursor

data/
  projects.ts               # All project metadata — edit this first

lib/
  utils.ts                  # cn() helper
```

## Adding a project

1. Add an entry to `data/projects.ts`
2. Create content inside the matching `<Section>` blocks in `app/work/[slug]/page.tsx`
3. Drop a cover image in `public/images/` and wire it up in the ProjectCard thumbnail

## Deploying to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy (first time — follow prompts to link your domain)
vercel

# Production deploy
vercel --prod
```

## Custom domain

In the Vercel dashboard → Project → Settings → Domains, add your domain and follow the DNS instructions for your registrar.

## Design tokens

All colors, fonts, and spacing live in `app/globals.css` as CSS custom properties (`--ink`, `--cream`, `--clay`, etc.). Change them in one place and the whole site updates.
