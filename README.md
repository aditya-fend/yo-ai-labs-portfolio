# Frontend / UI Engineer Portfolio

Portfolio for the YO AI Labs Frontend / UI Engineer role. Next.js 16, React 19, TypeScript (strict), Tailwind CSS 4. Canvas 2D + SVG for the interactive lab; no animation library.

## Run

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm lint
pnpm test
pnpm build
```

## Testing

`pnpm test` runs Vitest (jsdom). Three suites:

| Suite | What it proves |
|---|---|
| `tests/spec-study.test.ts` | The displayed acceptance criteria are real data: padding 20, radius 14, 8px grid, contrast >= 4.5:1, state change <= 300ms. |
| `tests/particle-field.test.tsx` | Particle count is capped; on unmount the rAF is cancelled and all three pointer listeners are removed. |
| `tests/data-contract.test.ts` | Every project has a valid `https://` live URL, GitHub repo URL, valid accent hex, and non-empty highlights. |

**Passing** = all 6 assertions green, `pnpm lint` clean, `pnpm build` with zero TypeScript errors. CI (`.github/workflows/ci.yml`) runs all three on every push and pull request.

`tests/setup.ts` stubs Canvas 2D and Intersection/Resize observers because jsdom does not implement them. It is test-only and excluded from the app bundle.

## Deploy

Vercel: https://yo-ai-labs-portfolio.vercel.app

## Structure

- `src/data/portfolio.ts` — single source of truth for all content
- `src/components/site/` — page sections
- `src/components/lab/` — Canvas 2D / SVG experiments
- `tests/` — unit and DOM tests
