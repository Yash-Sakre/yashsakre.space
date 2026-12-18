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
  company: "Intozi Tech",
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
    { text: "Tauri", strong: true },
    { text: "." },
  ] satisfies BioSegment[],

  tagline: "Frontend engineer building fast, production-grade interfaces for real-time products.",
  summary:
    "Frontend engineer with about 2 years of experience building React and TypeScript apps for camera-video and AI-pipeline products. Focused on web performance: 7x faster builds, 90%+ less JavaScript on first load, and heavy work moved off the main thread with Web Workers, WebAssembly, and WebGPU. Also builds in-browser video tooling and a shared design system.",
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
  "react",
  "nextjs",
  "redux",
  "tailwindcss",
  "sass",
  "framermotion",
  "tauri",
  "nodejs",
  "antdesign",
  "wasm",
  "fastify",
  "sqlite",
  "vitest",
  "testinglibrary",
  "biome",
  "git",
  "docker",
  "nginx",
  "vitejs",
  "storybook",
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
    company: "Intozi Tech",
    role: "Software Developer (Frontend)",
    period: "Jan 2025 — Present",
    current: true,
    location: "Gurugram, India",
    type: "Full-time",
    summary:
      "Frontend for a computer-vision automation platform: the real-time dashboards, video tooling, and workflow builder operators use to run cameras, services, and pipelines from one place.",
    tech: ["React", "TypeScript", "JavaScript", "React Router", "Ant Design", "Tailwind CSS", "Storybook", "Vite", "WebAssembly", "Vitest", "React Testing Library", "Biome", "Docker", "Nginx"],
    highlights: [
      {
        title: "Build, Bundle & State Architecture",
        description:
          "Led the migration to Vite 8 (Rolldown), taking production builds from 49s to 7s — 7x faster. Route lazy loading and lodash tree-shaking then cut the JavaScript the login page downloads from 15.5 MB to 1.3 MB, 92% less. Replaced Redux with TanStack Query and Zustand, and virtualized large lists with TanStack Virtual.",
        tags: ["Vite", "TanStack Query", "Virtualization"],
      },
      {
        title: "Main-Thread Performance",
        description:
          "Moved PBKDF2 decryption (100K iterations) off the main thread behind a single async API, cutting the blocking per decrypt from 0.8s to about 17ms. A lighter storage-key format took another 1.7s off page load.",
        tags: ["Web Workers", "Web Crypto", "Performance"],
      },
      {
        title: "Recordings Module",
        description:
          "Built multi-camera recording playback on an NGINX VOD backend, with seek and scrubbing. Added in-browser HLS → MP4 clip export on ffmpeg.wasm, with no server and no re-encoding, running at 107x realtime.",
        tags: ["HLS", "ffmpeg.wasm", "NGINX VOD"],
      },
      {
        title: "No-Code Pipeline Builder & GPU Orchestration",
        description:
          "Built a React Flow builder that links AI models with event, alert, and logic blocks into video-analytics apps, with live status over WebSockets. A drag-and-drop tool then places those AI apps and cameras on GPU servers. It manages 700+ cameras and cut manual ops by 40%.",
        tags: ["React Flow", "WebSockets", "Drag & Drop"],
      },
      {
        title: "Real-time Notification Pipeline",
        description:
          "Built the real-time notification pipeline from scratch, carrying alerts from live events to the user: event intake, grouping, Do Not Disturb filtering, and delivery to live alerts and a notification tray.",
        tags: ["WebSockets", "Real-time", "Notifications"],
      },
      {
        title: "Design System & Component Library",
        description:
          "Owned a Storybook design system of 40+ React components with shared tokens and docs, adopted across 3 apps. It cut the time to build new feature UI by about 30%.",
        tags: ["Storybook", "Design System", "Components"],
      },
      {
        title: "Codebase Cleanup & Theming",
        description:
          "Led a codebase cleanup: replaced hardcoded colours with light and dark theme tokens, restructured folders and icons, set up Biome linting, and wrote a performance audit.",
        tags: ["Theming", "Biome", "Refactoring"],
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
    slug: "atlas",
    name: "Atlas",
    year: "2026",
    tagline: "Map a React codebase without running it.",
    description:
      "A static-analysis CLI, published on npm as codebase-atlas, that maps a React/TypeScript codebase from its AST, so developers find the components, hooks, utilities, and routes that already exist before writing new ones. On a 1,211-file production codebase it catalogued 2,394 reusable assets and flagged 201 duplicate candidates, 32 dead exports, and 135 unused CSS selectors, all explorable in an interactive dependency-graph dashboard. It also ships an MCP server, so AI coding agents (Claude Code, Codex, Cursor) check for existing code before generating new code. Covered by 31 Vitest tests, including integration tests for Next.js route detection in monorepos.",
    tech: ["TypeScript", "Node.js", "React", "AST Analysis", "MCP", "Vite", "Vitest"],
    github: "https://github.com/Yash-Sakre/atlas",
    live: "https://yash-sakre.github.io/atlas/",
    image: "/thumbnails/atlas.png",
  },
  {
    slug: "mnemo",
    name: "Mnemo",
    year: "2026",
    tagline: "Every photo you've ever taken, remembered.",
    description:
      "A private photo and video browser for Windows and Linux. Point it at a library of up to 100,000 files and browse by date, place, camera, or what's in the picture — everything stays on your machine, and no file is ever moved or modified. Under the hood, a Tauri 2 shell supervises a Node.js backend over a token-secured loopback API. It indexes 10,000 files in 32 seconds and re-scans an unchanged library in 0.3s. HEIC photos decode in WebAssembly worker threads (grid tiles went from 1.4s to ~30ms), previews render in memory rather than to disk, and perceptual hashing finds look-alike duplicates. On-device AI captioning describes every photo with Florence-2 on ONNX Runtime, indexed in SQLite FTS5 so you can search for \"waterfall\" or \"birthday cake\". The inference loop runs directly on ONNX Runtime with a key/value cache, matching transformers.js output at about twice the speed, and WebGPU offload takes a photo from 3.6s to 1.2s on a GTX 1650.",
    tech: ["Tauri", "React", "TypeScript", "Node.js", "Fastify", "SQLite", "Rust", "ONNX Runtime"],
    live: "https://getmnemo.pages.dev",
    image: "/thumbnails/mnemo.png",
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
  {
    title: "Lead Organizer — OpinHacks 2023",
    detail: "Led the organizing of a college hackathon at Bhilai Institute of Technology, Durg, with about 200 participants.",
    meta: "College Hackathon",
  },
];
