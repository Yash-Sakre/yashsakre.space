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
    { text: "Tauri", strong: true },
    { text: "." },
  ] satisfies BioSegment[],

  tagline: "Frontend engineer building fast, production-grade interfaces for real-time products.",
  summary:
    "Frontend engineer with ~2 years of experience building performance-intensive, real-time web apps — WebSocket-driven systems, HLS video playback and export, build optimization, and reusable design systems.",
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
  "fastify",
  "sqlite",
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
    company: "Intozi",
    role: "Software Developer (Frontend)",
    period: "Jan 2025 — Present",
    current: true,
    location: "Gurugram, India",
    type: "Full-time",
    summary:
      "Frontend for a computer-vision automation platform: the real-time dashboards, video tooling, and workflow builder operators use to run cameras, services, and pipelines from one place.",
    tech: ["React", "TypeScript", "JavaScript", "React Router", "Ant Design", "Tailwind CSS", "Storybook", "Vite", "WebAssembly", "Biome", "Docker", "Nginx"],
    highlights: [
      {
        title: "Workflow & GPU Orchestration Platform",
        description:
          "Built a workflow builder in React Flow where operators compose and run Docker-backed AI pipelines visually, with connection validation, cycle detection, and prompt-to-flow generation. A drag-and-drop console then deploys those services onto GPU servers, with GPU auto-assignment and container start/stop. Partnered with the backend team to define the WebSocket event schema that streams live execution state. Cut manual operational effort by 40%.",
        tags: ["React Flow", "WebSockets", "Docker"],
      },
      {
        title: "Recording & Video Export",
        description:
          "Shipped multi-camera recording playback on an NGINX VOD backend, with seek, scrubbing, and keyboard shortcuts. Built in-browser HLS → MP4 clip export on ffmpeg.wasm, with no server and no re-encoding: a 10-minute clip exports in 5.6s, 107x realtime.",
        tags: ["HLS", "ffmpeg.wasm", "NGINX VOD"],
      },
      {
        title: "Build, Bundle & State Architecture",
        description:
          "Led the migration to Vite 8 (Rolldown), taking production builds from 49s to 7s — 7x faster. Lazy loading every route then cut the JavaScript the login page downloads from 15.5 MB to about 1.3 MB, over 90% less. Virtualized large device, ROI, and event lists with TanStack Virtual, and moved state management from Redux to TanStack Query and Zustand.",
        tags: ["Vite", "TanStack Query", "Virtualization"],
      },
      {
        title: "Main-Thread Performance",
        description:
          "Moved PBKDF2 decryption (100K iterations) off the main thread behind a single async API: native Web Crypto on HTTPS, a CryptoJS Web Worker on HTTP. That removed 11.9s of UI blocking and cut processing time from 31.9s to 5.5s.",
        tags: ["Web Workers", "Web Crypto", "Performance"],
      },
      {
        title: "Design System & Component Library",
        description:
          "Owned a Storybook design system of 40+ components with shared tokens, variants, and docs, and drove its adoption across 3 applications. It cut the time to build new feature UI by about 30%.",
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
    slug: "atlas",
    name: "Atlas",
    year: "2026",
    tagline: "Map a React codebase without running it.",
    description:
      "A static-analysis CLI, published on npm as codebase-atlas, that maps a React/TypeScript codebase from its AST, so developers find the components, hooks, utilities, and routes that already exist before writing new ones. On a 1,211-file production codebase it catalogued 2,394 reusable assets and flagged 201 duplicate candidates, 32 dead exports, and 135 unused CSS selectors, all explorable in an interactive dependency-graph dashboard. It also ships an MCP server, so AI coding agents (Claude Code, Codex, Cursor) check for existing code before generating new code.",
    tech: ["TypeScript", "Node.js", "React", "AST Analysis", "MCP", "Vite"],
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
];
