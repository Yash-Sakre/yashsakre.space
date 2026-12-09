# Yash Sakre — Portfolio

A fast, pixel-flavored portfolio built with a modern TypeScript-first stack.

## Stack

- **Next.js 16** (App Router) + **React 19**
- **Tailwind CSS v4** with OKLCH design tokens (violet brand accent)
- **Geist Pixel** (`geist` package) — pixel accent face (name, numbers)
- **next-themes** — dark / light theme switcher (defaults to dark)
- **Motion** (`motion/react`) — subtle scroll reveals
- **lucide-react** — icons (brand icons are inline SVG in `src/components/icons.tsx`)
- shadcn-style UI primitives (`cva` + `tailwind-merge`)

## Getting started

Requires Node 20.9+ (see `.nvmrc`) and pnpm (version pinned in `package.json`;
run `corepack enable` to use it automatically).

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Other scripts:

```bash
pnpm build      # production build
pnpm start      # serve the production build
pnpm lint       # eslint
pnpm typecheck  # tsc --noEmit
```

## Editing content

**All copy lives in one file: [`src/lib/data.ts`](src/lib/data.ts).**
Update your profile, experience, tech stack, projects, and links there — every
section reads from it. Nothing else needs to change for a content update.

- `profile` — name, role, tagline, summary, email, location, photo
- `socials` — GitHub / LinkedIn / email
- `experiences` — work history (Intozi) with per-role highlights
- `techStack` — ordered logo keys shown in the hero
- `projects` — name, tagline, links, and a thumbnail for the hover preview
- `education` / `achievements`

**Hero photo:** drop a square photo at `public/avatar.jpg` (or change
`profile.photo`). Until it exists, the hero shows the pixel logo instead.

**Notes** live in [`src/lib/notes.ts`](src/lib/notes.ts). Notes marked
`draft: true` show only in `pnpm dev`; production builds leave them out, and
the Notes section, `/notes` page and footer link appear once one is published.

## Structure

```
src/
├─ app/
│  ├─ layout.tsx        # fonts, metadata, ThemeProvider, Navbar + Footer shell
│  ├─ page.tsx          # assembles the sections
│  ├─ work/[slug]/      # project pages
│  ├─ notes/            # notes index + [slug] pages
│  ├─ opengraph-image.tsx  # generated share images (also per project / note)
│  ├─ globals.css       # Tailwind v4 + design tokens (light/dark)
│  └─ icon.svg          # favicon
├─ components/
│  ├─ pixel/            # pixel effects: hero field, image reveal, portrait, theme wipe, text scramble
│  ├─ sections/         # hero (incl. tech stack), contributions, experience, projects, notes
│  ├─ navbar.tsx · footer.tsx (contact) · cta-link.tsx · section.tsx · …
└─ lib/
   ├─ data.ts           # ← single source of truth for content
   ├─ notes.ts          # write-ups (drafts are dev-only)
   ├─ github.ts         # GitHub contributions calendar
   ├─ og-card.tsx · pixel-font.ts  # share-image renderer + 5×7 bitmap font
   ├─ sound.ts          # optional 8-bit UI sounds (off by default)
   └─ utils.ts          # cn() helper
```

## Customization notes

- **Brand color:** change `--brand` (light and `.dark`) in `src/app/globals.css`.
- **Theme default:** `defaultTheme` in `src/app/layout.tsx`.
- **Domain:** set your real domain in `metadataBase` (`src/app/layout.tsx`).
- **Resume download:** drop `resume.pdf` into `public/` and wire a link in the
  hero or nav if you want a download button.

## Deploy

Deploys as static output anywhere; easiest on [Vercel](https://vercel.com/new).
