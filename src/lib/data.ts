/**
 * Single source of truth for all portfolio content.
 * Edit the values here — every section reads from this file.
 */

/** Canonical address of the live site (metadata, sitemap, robots). */
export const siteUrl = "https://yashsakre.space";

export type BioSegment = { text: string; strong?: boolean };

export const profile = {
  name: "Yash Sakre",
  firstName: "Yash",
  role: "Frontend Software Engineer",
  company: "Intozi",
  location: "Gurugram, India",
  email: "yashsakre940@gmail.com",
  available: true,
  availableLabel: "Open to work",
  /**
   * Hero portrait, served from `public/`. Until the file exists the hero
   * shows the pixel logo in its place. A square photo works best.
   */
  photo: "/avatar.jpg",

  /**
   * Hero bio. `strong` segments render in the foreground color (everything
   * else is muted), so the eye lands on the tools.
   */
  bio: [
    {
      text: "I'm a frontend engineer who builds fast, real-time interfaces for the web — dashboards, media-heavy apps, and the design systems behind them. I care about the details people feel but rarely notice: how quickly things load, how instantly they respond, and how well they hold up as products grow. I work mostly with ",
    },
    { text: "React", strong: true },
    { text: ", " },
    { text: "TypeScript", strong: true },
    { text: ", " },
    { text: "Next.js", strong: true },
    { text: ", and " },
    { text: "Electron", strong: true },
    { text: "." },
  ] satisfies BioSegment[],

  tagline: "Frontend engineer building fast, production-grade interfaces for real-time products.",
  summary:
    "Frontend engineer with ~2 years of experience building performance-intensive, real-time web apps — WebSocket-driven systems, HLS/H.265 video streaming, build optimization, and reusable design systems.",
} as const;

export const socials = {
  github: "https://github.com/Yash-Sakre",
  linkedin: "https://www.linkedin.com/in/yash-sakre/",
  email: `mailto:${profile.email}`,
} as const;

/** Ordered tech stack — keys map to colored logos in `brand-icons.tsx`. */
export const techStack = [
  "typescript",
  "javascript",
  "html5",
  "css3",
  "python",
  "rust",
  "react",
  "nextjs",
  "redux",
  "tailwindcss",
  "sass",
  "framermotion",
  "electron",
  "tauri",
  "webrtc",
  "nodejs",
  "fastify",
  "postgresql",
  "sqlite",
  "mongodb",
  "prisma",
  "git",
  "docker",
  "nginx",
  "vitejs",
  "storybook",
  "vitest",
  "jest",
  "testinglibrary",
  "vercel",
] as const;

export type Highlight = {
  title: string;
  description: string;
  tags: string[];
};

export type Experience = {
  company: string;
  role: string;
  period: string;
  current?: boolean;
  location?: string;
  type?: string;
  summary: string;
  highlights: Highlight[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    company: "Intozi",
    role: "Software Developer (Frontend)",
    period: "Jan 2025 — Present",
    current: true,
    location: "Gurugram, India",
    type: "Full-time",
    summary:
      "Frontend for a computer-vision automation platform: the real-time dashboards, video tooling, and workflow builder operators use to run cameras, services, and pipelines from one place.",
    tech: ["React", "TypeScript", "Electron", "Redux", "Tailwind CSS", "Storybook", "Vite", "Docker", "Nginx"],
    highlights: [
      {
        title: "Real-time Automation Dashboard",
        description:
          "Built a node-based workflow builder in React Flow where operators compose and run Docker-backed service pipelines visually. A WebSocket event layer streams live execution state and camera switching back to the canvas. Cut manual operational effort by 40%.",
        tags: ["React Flow", "WebSockets", "Docker"],
      },
      {
        title: "Cross-Platform Video Management System",
        description:
          "Building an Electron desktop client that decodes H.265 (HEVC) on the client and plays HLS — 100 concurrent streams, each reaching its first frame in under 2s.",
        tags: ["Electron", "H.265 / HLS", "Performance"],
      },
      {
        title: "Recording & Streaming Pipeline",
        description:
          "Shipped recording management and playback on an NGINX VOD backend — seek, scrubbing, and export across multi-camera deployments.",
        tags: ["NGINX VOD", "HLS", "Media"],
      },
      {
        title: "Build & Bundle Optimization",
        description:
          "Migrated the codebase to Vite 8 (Rolldown), taking production builds from 49s to 7s — 7x faster. Lazy loading every route then cut the JavaScript the login page downloads from 15.5 MB to about 1.3 MB, over 90% less.",
        tags: ["Vite", "Rolldown", "Code Splitting"],
      },
      {
        title: "Design System & Component Library",
        description:
          "Set up a Storybook design system of 40+ components with shared tokens, variants, and docs. Adopted across 3 applications, it cut the time to build new feature UI by about 30%.",
        tags: ["Storybook", "Design System", "Components"],
      },
    ],
  },
];

export type Project = {
  /** URL segment for the project's page: /work/<slug>. */
  slug: string;
  name: string;
  year: string;
  tagline: string;
  description: string;
  tech: string[];
  github?: string;
  live?: string;
  /** Screenshot shown in the hover preview; null → styled fallback. */
  image?: string;
};

export const projects: Project[] = [
  {
    slug: "mnemo",
    name: "Mnemo",
    year: "2026",
    tagline: "Every photo you've ever taken, remembered.",
    description:
      "A private photo and video browser for Windows and Linux. Point it at a library of up to 100,000 files and browse by date, place, or camera — everything stays on your machine, and no file is ever moved or modified. Under the hood, a Tauri 2 shell supervises a Node.js backend over a token-secured loopback API. It indexes 10,000 files in 32 seconds and re-scans an unchanged library in 0.3s. HEIC photos decode in WebAssembly worker threads (grid tiles went from 1.4s to ~30ms), previews render in memory rather than to disk, and perceptual hashing finds look-alike duplicates.",
    tech: ["Tauri", "React", "TypeScript", "Node.js", "Fastify", "SQLite", "Rust"],
    live: "https://getmnemo.pages.dev",
    image: "/thumbnails/mnemo.png",
  },
  {
    slug: "atlas",
    name: "Atlas",
    year: "2025",
    tagline: "Map a React codebase without running it.",
    description:
      "Point Atlas at a React codebase and get a map of it without running a line. It discovers components, hooks, utilities, stores, and routes — 1,300 files in 36 seconds — then builds dependency graphs and import maps from the AST and flags circular dependencies and dead code. An interactive dashboard ties it together for finding your way around code you didn't write.",
    tech: ["React", "TypeScript", "AST Analysis", "Vite", "Node.js"],
    github: "https://github.com/Yash-Sakre/atlas",
    live: "https://yash-sakre.github.io/atlas/",
    image: "/thumbnails/atlas.png",
  },
  {
    slug: "brrt",
    name: "brrt",
    year: "2024",
    tagline: "Type fast, measured to the millisecond.",
    description:
      "A typing trainer that tracks WPM, CPM, accuracy, and every mistake as you type — and stays under 16ms from keystroke to paint (one frame at 60fps), even at 150+ WPM. Input is evaluated as a diff and re-renders are scoped, so only the characters that change repaint. Multiple modes, configurable test lengths, and a breakdown after every run.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/Yash-Sakre/brrt",
    live: "https://brrt-dun.vercel.app",
    image: "/thumbnails/brrt.png",
  },
];

export type Credential = {
  title: string;
  detail: string;
  meta: string;
};

export const education: Credential = {
  title: "B.Tech, Computer Science & Engineering",
  detail: "Bhilai Institute of Technology, Durg",
  meta: "2020 — 2024 · CGPA 9.08",
};

export const achievements: Credential[] = [
  {
    title: "Winner — Kavach 2023",
    detail: "National hackathon run by the Government of India — first place among 1,000+ participants.",
    meta: "National Hackathon",
  },
  {
    title: "Finalist — Smart India Hackathon 2022",
    detail: "Reached the finals on a DRDO problem statement.",
    meta: "SIH 2022",
  },
];
