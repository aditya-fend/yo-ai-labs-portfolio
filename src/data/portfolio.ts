// Single source of truth for portfolio content.
// Positioning: Frontend / UI Engineer — complex interfaces, React/TypeScript,
// SVG/Canvas rendering, visual→code translation, debugging, testing.

export const profile = {
  name: "Aditya Fend",
  role: "Frontend / UI Engineer",
  tagline: "I turn complex interfaces into precise, verifiable code.",
  subline:
    "React + TypeScript engineer focused on complex UI, SVG/Canvas rendering, and translating visual specs into reproducible, tested builds.",
  location: "Grobogan, Indonesia",
  availability: "Remote · Worldwide",
  email: "hello@adityafend.dev", // placeholder — confirm before deploy
  github: "https://github.com/aditya-fend",
  githubUser: "aditya-fend",
  website: "https://aditya-fend.vercel.app",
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
    items: ["SVG", "Canvas 2D", "Three.js", "GSAP", "Framer Motion", "shadcn/ui", "Radix"],
  },
  {
    title: "Data & Backend",
    items: ["Go", "Node.js", "Prisma", "Supabase", "MySQL / MariaDB", "NextAuth"],
  },
  {
    title: "Quality & Tooling",
    items: ["Playwright", "Vitest", "ESLint", "Git / GitHub Actions", "Figma"],
  },
];

export type Project = {
  slug: string;
  name: string;
  summary: string;
  role: string;
  stack: string[];
  live?: string;
  repo?: string;
  highlights: string[];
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
    live: "https://intent-shield-pearl.vercel.app",
    repo: "https://github.com/aditya-fend/intent-shield",
    highlights: [
      "Built the interactive intent → review → EIP-712 sign flow",
      "Three.js/RainbowKit wallet surface with real-time validation",
      "L1 off-chain + L2 on-chain verification surfaced in a proof dashboard",
    ],
    accent: "#7c5cff",
  },
  {
    slug: "workspace-pro",
    name: "WorkSpace Pro",
    summary:
      "Multi-tenant task management with a drag-to-move Kanban board, RBAC, and AI-powered subtask generation.",
    role: "Full-stack",
    stack: ["Next.js 16", "React 19", "TypeScript", "Prisma", "MariaDB", "Gemini"],
    live: "https://workspace-pro-gamma.vercel.app",
    repo: "https://github.com/aditya-fend/workspace-pro",
    highlights: [
      "Custom Kanban with filters, search, and priority weighting",
      "Role-based access (ADMIN / DEVELOPER) with JWT sessions",
      "BRD → structured subtasks via Gemini, editable inline",
    ],
    accent: "#22d3ee",
  },
  {
    slug: "perpustakaan-desa",
    name: "Perpustakaan Desa Cingkrong",
    summary:
      "Village library platform — catalog, borrowing, and member management for a real community.",
    role: "Frontend",
    stack: ["React", "TypeScript", "Vite", "Supabase", "Framer Motion", "Tailwind"],
    live: "https://perpustakaan-desa-cingkrong.vercel.app",
    repo: "https://github.com/aditya-fend/perpustakaan-desa-cingkrong",
    highlights: [
      "Fast SPA with animated route transitions",
      "Supabase auth + realtime catalog data",
      "Accessible, keyboard-friendly forms and tables",
    ],
    accent: "#34d399",
  },
  {
    slug: "devtasks",
    name: "DevTasks",
    summary:
      "Open-source developer command center: roadmap tasks, snippet registry, dev utilities, and a global shortcuts HUD.",
    role: "Open-source contributor",
    stack: ["React 19", "Vite", "Tailwind 4", "React Router"],
    live: "https://dev-tasks-beta.vercel.app",
    repo: "https://github.com/aditya-fend/devtasks",
    highlights: [
      "Offline dev utilities (regex tester, JSON formatter, encoders)",
      "Monochrome theming with polished micro-interactions",
      "Contributed UI improvements to a beginner-friendly OSS project",
    ],
    accent: "#f59e0b",
  },
];

export type Contribution = {
  name: string;
  description: string;
  repo: string;
};

export const contributions: Contribution[] = [
  {
    name: "Kana Dojo",
    description: "UI contributions to an open-source Japanese-learning platform.",
    repo: "https://github.com/aditya-fend/kana-dojo",
  },
  {
    name: "StorySpark AI",
    description: "Open-source platform for generating story variations from a prompt.",
    repo: "https://github.com/aditya-fend/story-spark-ai",
  },
  {
    name: "Creative Tim UI",
    description: "Component & block contributions to an open UI registry.",
    repo: "https://github.com/aditya-fend/ui",
  },
];

export const stats = [
  { label: "Public repos", value: "9" },
  { label: "Live projects", value: "4" },
  { label: "Years building", value: "2" },
];
