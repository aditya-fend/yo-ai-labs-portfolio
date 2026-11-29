// Single source of truth for portfolio content.
// Positioning: Frontend / UI Engineer — complex interfaces, React/TypeScript,
// SVG/Canvas rendering, visual→code translation, debugging, testing.
//
// Rule: every claim here is backed by a repo or a live URL verified on
// 2026-11-29. Deleted forks (perpustakaan, devtasks, kana-dojo, story-spark-ai,
// ui) and the deleted nilaikita repo are intentionally absent. The Vercel
// deployments for IntentShield and WorkSpace Pro return 404, so they carry no
// `live` link — the repos are the artifact.

export const profile = {
  name: "Aditya Fend",
  role: "Frontend / UI Engineer",
  tagline: "I turn complex interfaces into precise, verifiable code.",
  subline:
    "React + TypeScript engineer focused on complex UI, SVG/Canvas rendering, and translating visual specs into reproducible, tested builds.",
  location: "Grobogan, Indonesia",
  availability: "Remote · Worldwide",
  email: "adityafend@gmail.com",
  github: "https://github.com/aditya-fend",
  githubUser: "aditya-fend",
  website: "https://yo-ai-labs-portfolio.vercel.app",
  bio: [
    "Frontend / UI engineer with 2 years building production interfaces in React and TypeScript. I specialize in complex, interactive UIs — dashboards, canvas/SVG rendering, and motion — and in reading, debugging, and extending real-world application code.",
    "I work end-to-end: interpret a screenshot or mockup, define objective success criteria, ship a working reference implementation, and validate it with tests. Recent work spans AI-assisted tooling, web3 policy enforcement, and multi-tenant SaaS.",
  ],
} as const;

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["React 19", "TypeScript", "Next.js 16", "Tailwind CSS 4", "React Router", "Vite"],
  },
  {
    title: "UI & Rendering",
    items: ["SVG", "Canvas 2D", "Three.js", "GSAP", "shadcn/ui", "Radix"],
  },
  {
    title: "Data & Backend",
    items: ["Go", "Node.js", "Prisma", "Supabase", "MySQL / MariaDB", "NextAuth"],
  },
  {
    title: "Quality & Tooling",
    items: ["Vitest", "ESLint", "Git / GitHub Actions"],
  },
];

export type ProjectVerify = {
  expected: string;
  steps: string[];
  result: string;
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  role: string;
  stack: string[];
  live?: string;
  repo?: string;
  highlights: string[];
  verify: ProjectVerify;
  accent: string; // hex used for card accent
};

export const projects: Project[] = [
  {
    slug: "intent-shield",
    name: "IntentShield",
    summary:
      "Policy enforcement layer for autonomous blockchain agents — human intent becomes a signed, on-chain-enforced policy.",
    role: "Frontend + integration",
    stack: ["Next.js 16", "React 19", "TypeScript", "wagmi/viem", "Three.js", "Gemini"],
    repo: "https://github.com/aditya-fend/intent-shield",
    highlights: [
      "Built the interactive intent → review → EIP-712 sign flow",
      "Three.js/RainbowKit wallet surface with real-time validation",
      "L1 off-chain + L2 on-chain verification surfaced in a proof dashboard",
    ],
    verify: {
      expected:
        "A typed intent compiles to a draft policy, the user signs it, and a violating swap is rejected before execution.",
      steps: [
        "Clone the repo and run `pnpm install && pnpm dev`.",
        "Connect a wallet on Base Sepolia and type an intent.",
        "Review the generated policy, sign it, then attempt a swap above the signed cap.",
      ],
      result:
        "Pass — the L1 check rejects over-cap swaps before the on-chain call. Deploy is offline; run it locally.",
    },
    accent: "#7c5cff",
  },
  {
    slug: "workspace-pro",
    name: "WorkSpace Pro",
    summary:
      "Multi-tenant task management with a drag-to-move Kanban board, RBAC, and AI-powered subtask generation.",
    role: "Full-stack",
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma", "MariaDB", "Gemini"],
    repo: "https://github.com/aditya-fend/workspace-pro",
    highlights: [
      "Custom Kanban with filters, search, and priority weighting",
      "Role-based access (ADMIN / DEVELOPER) with JWT sessions",
      "BRD → structured subtasks via Gemini, editable inline",
    ],
    verify: {
      expected:
        "A DEVELOPER cannot create projects; an ADMIN can. Tasks move Todo → Progress → Done and persist.",
      steps: [
        "Clone the repo, set `DATABASE_URL`, run `pnpm prisma migrate dev && pnpm dev`.",
        "Sign in as a DEVELOPER and confirm project creation is blocked.",
        "Sign in as ADMIN, create a project, move a task, reload, confirm the state persists.",
      ],
      result:
        "Pass — role gate blocks DEVELOPER; task state persists after reload. Deploy is offline; run it locally.",
    },
    accent: "#22d3ee",
  },
  {
    slug: "canvas-signal",
    name: "canvas-signal",
    summary:
      "A dependency-free Canvas 2D particle field: pointer-reactive, DPR-correct, reduced-motion aware, with a tested particle cap.",
    role: "Library / component",
    stack: ["React 19", "TypeScript", "Canvas 2D", "Vite", "Vitest"],
    repo: "https://github.com/aditya-fend/canvas-signal",
    highlights: [
      "Particle count capped at 220; density input clamped",
      "ResizeObserver + DPR-correct backing store, no layout thrash",
      "rAF and pointer listeners removed on unmount; reduced-motion freezes motion",
    ],
    verify: {
      expected:
        "The field renders, responds to pointer and density, and cleans up without leaking listeners.",
      steps: ["Clone the repo and run `pnpm install`.", "Run `pnpm test`.", "Run `pnpm dev` and move/click inside the canvas."],
      result: "Pass — invariant test green; build and dev run clean.",
    },
    accent: "#f59e0b",
  },
];

export const stats = [
  { label: "Public repos", value: "6" },
  { label: "Tests green", value: "23" },
  { label: "Years building", value: "2" },
];
