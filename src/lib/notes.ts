/**
 * Short write-ups, shown at /notes and on the homepage.
 *
 * `draft: true` notes appear only in development (`pnpm dev`): they're
 * left out of production builds, so nothing half-written ships.
 *
 * Text in `p` and `list` blocks supports two inline marks: `code` in
 * backticks and **bold** in double asterisks.
 */

export type NoteBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "list"; items: string[] }
  | { type: "code"; lang?: string; code: string };

export type Note = {
  slug: string;
  title: string;
  /** ISO date, e.g. "2026-12-01". */
  date: string;
  summary: string;
  tags: string[];
  draft?: boolean;
  body: NoteBlock[];
};

const allNotes: Note[] = [
  {
    slug: "vite-8-49s-to-7s",
    title: "From 49 seconds to 7: moving to Vite 8",
    date: "2026-11-15",
    summary:
      "Migrating a production React dashboard to Vite 8 (Rolldown) made builds 7× faster. Lazy loading every route then cut the JavaScript on the login page by more than 90%.",
    tags: ["Vite", "Rolldown", "Code Splitting"],
    body: [
      {
        type: "p",
        text: "Two changes, two numbers. Moving to Vite 8 took production builds from 49 seconds to 7. Lazy loading every screen then cut the JavaScript the login page downloads from 15.5 MB to about 1.3 MB.",
      },

      { type: "h2", text: "Where we started" },
      {
        type: "p",
        text: "The app is the operator console for an AI video analytics platform: live camera walls, event triage, recordings and configuration. It had about 1,500 source files, all JavaScript, built with Vite 6.",
      },
      {
        type: "p",
        text: "A clean build took 49 seconds and produced 13 files. One of them was a single 15.5 MB JavaScript chunk holding every screen, the chart library, the video player and the code editor. The login page downloaded all of it before it could show a password field.",
      },

      { type: "h2", text: "The migration" },
      {
        type: "p",
        text: "Vite 8 replaces esbuild and Rollup with Rolldown and Oxc. The upgrade was two version bumps in `package.json`. The real work was fixing what broke.",
      },
      {
        type: "p",
        text: "**JSX in `.js` files stopped parsing.** The old config told esbuild to treat `.js` as JSX, and Oxc has no equivalent option: `lang` is left out of Vite's `OxcOptions`, and passing it anyway is ignored. An audit before the upgrade counted 436 `.js` files containing JSX. The fix was to rename them to `.jsx` with `git mv`, so their history followed. Imports carry no file extension, so only one import needed fixing. To stop it coming back, I added a check to our structure script that parses every `.js` file and fails the build if it finds JSX.",
      },
      {
        type: "p",
        text: "**esbuild config had to be ported.** `minify: 'esbuild'` became `minify: 'oxc'`, because esbuild isn't installed any more. `optimizeDeps.esbuildOptions` became `optimizeDeps.rolldownOptions`. That block was doing real work: react-draggable ships a bare `process.env.DRAGGABLE_DEBUG` reference, which throws in the browser. I ported it as a small transform plugin:",
      },
      {
        type: "code",
        lang: "js",
        code: `optimizeDeps: {
  rolldownOptions: {
    plugins: [{
      name: 'define-draggable-debug',
      transform(code) {
        if (!code.includes('process.env.DRAGGABLE_DEBUG')) return null;
        return code.replaceAll('process.env.DRAGGABLE_DEBUG', 'false');
      },
    }],
  },
},`,
      },
      {
        type: "p",
        text: "**A Babel plugin was dropped.** `@vitejs/plugin-react` v6 uses the automatic JSX runtime by default, so the Babel options block came out and the plugin call became plain `react()`.",
      },
      {
        type: "p",
        text: "**Lightning CSS caught two real bugs.** Vite 8's CSS minifier is stricter than PostCSS and rejected 2 of our 96 stylesheets: `var(var(--border-radius))` and `hsl(var(--secondary/80%))`. PostCSS had been silently dropping both, so one background had never rendered at all.",
      },
      {
        type: "p",
        text: "After that, builds took 7.1 seconds. Rolldown also split the output with no `manualChunks` config: 13 files became 44, and the largest chunk fell from 15.5 MB to 5.9 MB.",
      },

      { type: "h2", text: "Splitting by route" },
      {
        type: "p",
        text: "Automatic splitting helped, but the login page still loaded too much because of how routes were defined. Each section of the app (events, live wall, recordings, …) has one manifest file listing its screens. After sign-in, the app reads those manifests to choose the first screen the user has permission for. Every manifest imported its screens statically, so picking a landing page pulled in the whole app.",
      },
      {
        type: "p",
        text: "The fix was to make every screen in a manifest `lazy()`, and have the route builder wrap each one in `Suspense` inside an error boundary, which also catches a failed chunk download:",
      },
      {
        type: "code",
        lang: "jsx",
        code: `// Screens load on demand: the manifest is read on the login path,
// so a static import here would pull the whole app into it.
const EventsList = lazy(() => import('@/sections/Events/EventsList'));

const lazyScreen = (Screen) => (
  <Suspense fallback={<Loader />}>
    <Screen />
  </Suspense>
);`,
      },
      {
        type: "p",
        text: "The app shell, the chat panel and the widget playground became lazy for the same reason. ECharts now loads through one module that registers only the chart types we use, and lodash is imported one method at a time.",
      },
      { type: "p", text: "Two things caught me out:" },
      {
        type: "list",
        items: [
          "**One static import cancels a split.** If a lazy module also exports a constant that another screen imports, that module ends up in the importer's chunk. Rolldown warns about it with `[INEFFECTIVE_DYNAMIC_IMPORT]`. The fix is to move the constant into its own small file.",
          "**Deploys break open tabs.** A tab left open across a deploy asks for chunk files the new build no longer has. The app now listens for `vite:preloadError` and reloads once, with a timestamp guard so a missing chunk can't cause a reload loop.",
        ],
      },

      { type: "h2", text: "Results" },
      {
        type: "list",
        items: [
          "**Builds:** 49s → 7s.",
          "**Login page JavaScript:** 15.5 MB → about 1.3 MB.",
          "**Total output:** about the same (~15.8 MB). The app didn't get smaller; users now download only the screens they open.",
        ],
      },
    ],
  },
  {
    slug: "decrypts-off-the-main-thread",
    title: "Taking 0.8-second decrypts off the main thread",
    date: "2026-12-01",
    summary:
      "Every API response and websocket frame in our dashboard was decrypted on the main thread, at 0.8 seconds each. WebCrypto, with a Web Worker fallback, took that to about 17 ms and kept the page responsive.",
    tags: ["Web Workers", "WebCrypto", "Performance"],
    body: [
      { type: "h2", text: "The problem" },
      {
        type: "p",
        text: "The dashboard's API responses and websocket frames arrive encrypted. Each decrypt first derives a key with PBKDF2: 100,000 rounds of SHA-256, in crypto-js, in plain JavaScript. That costs about 0.8 seconds of CPU, and it ran synchronously on the main thread. Each payload has its own random salt, so the derived key can't be reused for the next one.",
      },
      {
        type: "p",
        text: "It ran on every API response, on every live-event frame, and on every read of a persisted store at startup. The live event socket had a workaround: it decrypted one frame every two seconds, so the page froze in short bursts rather than all the time.",
      },

      { type: "h2", text: "Two paths, one function" },
      {
        type: "p",
        text: "I replaced the synchronous `decryptData` with `decryptDataAsync`. It produces the same output but has two paths inside:",
      },
      {
        type: "code",
        lang: "ts",
        code: `const canUseWebCrypto = () =>
  globalThis.isSecureContext === true && Boolean(globalThis.crypto?.subtle);

export function decryptDataAsync(data: string, password: string) {
  return canUseWebCrypto()
    // native, ~17 ms
    ? webCryptoDecrypt(data, password)
    // crypto-js, off the main thread
    : runInWorker({ op: 'decrypt', data, password });
}`,
      },
      {
        type: "p",
        text: "**WebCrypto is the fast path.** It's native, it runs off the main thread, and the same derivation takes about 17 ms. But `crypto.subtle` exists only in a secure context, and not every deployment serves the app from one.",
      },
      {
        type: "p",
        text: "**A Web Worker covers the rest.** crypto-js is just as slow there, but the page keeps running while it works. Both paths read and write identical bytes. I spelled out crypto-js's default hash function so the two could never drift apart.",
      },

      { type: "h2", text: "The worker client" },
      {
        type: "p",
        text: "There is one worker, started on first use. Each job gets an id, and a `Map` holds the promise waiting for that id:",
      },
      {
        type: "code",
        lang: "ts",
        code: `function runInWorker(job: AesJob): Promise<unknown> {
  const target = getWorker();
  if (!target) return Promise.resolve(runOnMainThread(job));
  return new Promise((resolve) => {
    const id = ++nextJobId;
    pendingJobs.set(id, { job, resolve });
    target.postMessage({ ...job, id });
  });
}`,
      },
      {
        type: "p",
        text: "If the worker fails to start, every waiting job falls back to the main thread: slow, but never broken. The function never rejects; a payload it can't read resolves to `null`, as the old function returned. Because the contract didn't change, most call sites only needed an `await`.",
      },

      { type: "h2", text: "Async changes the websocket" },
      {
        type: "p",
        text: "Making decryption async raised a new problem. React batches state updates, so if frames are set faster than React renders, a consumer's effect can miss some. The socket hook now:",
      },
      {
        type: "list",
        items: [
          "decrypts frames in arrival order;",
          "waits for React to commit each frame before setting the next, with a 500 ms cap;",
          "caps the queue at 100 frames and drops the oldest;",
          "uses a generation counter, so unmounting stops a drain that is waiting on a decrypt;",
          "skips a frame that fails to decrypt and logs a warning (before, one bad frame stalled the queue until the socket remounted).",
        ],
      },
      {
        type: "p",
        text: "Every socket also sends an encrypted auth frame when it opens, and its plaintext never changes. It's now encrypted once per session and cached as a promise, instead of costing 0.8 s on every connect and reconnect.",
      },

      { type: "h2", text: "The fastest work is none" },
      {
        type: "p",
        text: "Persisted stores were the one place that couldn't go async. They have to load synchronously: a permission check that runs before they load would flash the 403 page. They also used the 100,000-round format, which cost about 1.7 seconds on every page load.",
      },
      {
        type: "p",
        text: "Key stretching makes sense when the key is a guessable password. It wasn't protecting anything here, so I added a v2 storage format that derives its key once per page load with a single SHA-256, which takes microseconds. Old values are read once in the old format and rewritten as v2.",
      },

      { type: "h2", text: "Results" },
      {
        type: "list",
        items: [
          "**One decrypt:** about 0.8 s blocking the page → about 17 ms without blocking it. Where WebCrypto isn't available, it's still about 0.8 s, but in a worker.",
          "**Page load:** about 1.7 s faster.",
          "**Live events:** from one frame every two seconds to frames arriving as fast as they're decrypted, with no stall on a bad frame.",
        ],
      },
    ],
  },
];

const showDrafts = process.env.NODE_ENV !== "production";

/** Notes visible in this build, newest first. */
export const notes: Note[] = allNotes
  .filter((n) => showDrafts || !n.draft)
  .sort((a, b) => b.date.localeCompare(a.date));

export function formatNoteDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** Rough reading time at ~220 words a minute. */
export function readingTime(note: Note) {
  const words = note.body
    .map((b) =>
      b.type === "list" ? b.items.join(" ") : b.type === "code" ? b.code : b.text,
    )
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}
