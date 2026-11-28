// A real debugging session, reconstructed from git history.
// Repo: github.com/aditya-fend/workspace-pro
// Commits: f66dc0d4 -> db5447d8 -> 44e73b06 -> afc2e29e

export const debugCase = {
  title: "Prisma Client v6: build passed, runtime failed",
  project: "WorkSpace Pro",
  projectUrl: "https://github.com/aditya-fend/workspace-pro",
  symptom:
    "After regenerating the Prisma client with provider `prisma-client`, the app could not resolve `@/generated/prisma/client` at runtime. TypeScript passed locally because the generated folder was gitignored.",
  cause:
    "Prisma 6 changed the generator. Switching from `prisma-client-js` to `prisma-client` writes the client into `src/generated/prisma`. The import paths were updated, but the generated output stayed untracked and absent from CI and Vercel builds.",
  hypothesis:
    "The failure was not in the application code. It was a mismatch between where Prisma writes the client and where git expects tracked source. Two earlier fixes swapped the import back and forth without addressing the missing generated files.",
  traces: [
    { file: "prisma/schema.prisma", detail: "generator provider changed to `prisma-client`, output set to `../src/generated/prisma`" },
    { file: "src/lib/prisma.ts", detail: "import flipped between `@prisma/client` and `@/generated/prisma/client` twice" },
    { file: "src/types/next-auth.d.ts", detail: "same import drift for the `Role` enum" },
    { file: ".gitignore", detail: "`/src/generated/prisma` was still ignored — the root cause" },
  ],
  resolution:
    "Commit the generated client into the repo and remove it from `.gitignore`. Keep the `@/generated/prisma/client` import in both `prisma.ts` and the NextAuth type augmentation. Add `prisma generate` to the install step so regeneration is explicit, not implicit.",
  verification:
    "`pnpm build` succeeds on a clean checkout (no local generated folder). Runtime resolves the client without a `@prisma/client` fallback. Build and lint stay green in CI.",
  commits: [
    { sha: "f66dc0d4", label: "switch generator + imports" },
    { sha: "db5447d8", label: "revert import to @prisma/client" },
    { sha: "44e73b06", label: "import generated client again" },
    { sha: "afc2e29e", label: "commit generated client, unignore" },
  ],
  commitBase: "https://github.com/aditya-fend/workspace-pro/commit/",
} as const;
