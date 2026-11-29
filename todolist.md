## 5. English + prosedur verifikasi (8/8) — SELESAI 2026-11-29

- [x] Per proyek: expected behavior, langkah cek, hasil lulus/gagal — `verify` di `src/data/portfolio.ts`, dirender komponen `<Verify>` di `Projects.tsx` (expected + result selalu tampil, langkah di `<details>`)
- [x] Proofread bio, highlights, metadata. Hapus klaim tanpa artefak

Verifikasi awal (commit `664621c`): `pnpm lint` exit 0, `pnpm test` 7/7, `pnpm build` exit 0. Angka test final di bawah.

Klaim yang dihapus (tanpa artefak):
- `Figma` dan `Playwright` di skills/ticker — tidak ada file atau tes yang membuktikannya.
- Live URL IntentShield dan WorkSpace Pro — keduanya 404; homepage repo juga dikosongkan.
- `nilaikita` (repo 404), section "Open source" (kontribusi tidak tersisa).
- `perpustakaan-desa-cingkrong`, `devtasks` — fork sudah dihapus, 0 commit.
- Email placeholder `hello@adityafend.dev` → `adityafend@gmail.com`.
- Stats: 6 public repo (API GitHub), 2 tahun. Test: 23 (final).

## 6. Reference implementation (10/10) — SELESAI 2026-11-29

- [x] Satu task publik bergaya job — `#task`: brief 45 menit, target terukur (6 dimensi), deliverables, starter TS, 8 kriteria berbobot, pass mark 12/15
- [x] Bisa dikerjakan orang lain, lalu dicocokkan — `src/data/task.ts` (satu sumber), solusi referensi `src/components/lab/SparklineCard.tsx` + `sparkline.ts`, grader `tests/task-grader.test.tsx` menjalankan kriteria yang sama (empty state, flat series, single point, point count, aria, keyboard, reduced motion, range format)

Verifikasi: `pnpm lint` exit 0, `pnpm test` 23/23, `pnpm build` exit 0.

## 7. Visual ke spec (12/12) — SELESAI 2026-11-29

- [x] Contoh dari screenshot UI nyata, bukan SVG buatan sendiri — `#visual-study`: screenshot GitHub repo card asli (Chrome, DPR 1) di `public/study/github-repo-card.png`, 10 nilai diukur dari `getComputedStyle` DOM live, bukan perkiraan. Target, 3 keputusan, 3 penolakan, 5 kriteria
- [x] Diagram alur IntentShield — 6 langkah intent → review → EIP-712 → L1 check → decision, 2 branch berlabel; dirender sebagai `<ol aria-label>` semantik, bukan gambar

Verifikasi: `pnpm lint` exit 0 (1 warning `@next/next/no-img-element` — `<img>` disengaja untuk aspect-ratio 640×180), `pnpm test` 23/23, `pnpm build` exit 0.

## 8. Complex UI (15/15) — SELESAI 2026-11-29

- [x] Alur multi-step `#flow`: Intent → Policy → Review, validasi inline (`aria-invalid`/`aria-describedby`), fokus ke field invalid, ringkasan review, submit 600ms dengan `aria-busy`, error `role="alert"` + "Edit cap" (nilai tetap), sukses + "Run again" (reset penuh, bisa diulang)
- [x] Empty, loading, error, sukses semua ada. Simulasi lokal — tidak ada klaim wallet/backend

Verifikasi: `pnpm lint` exit 0, `pnpm test` 23/23, `pnpm build` exit 0.

Final, semua section: lint 0, test 23/23 (6 file), build 0. Situs live https://yo-ai-labs-portfolio.vercel.app (HTTP 200 anonim, 2026-11-29).
