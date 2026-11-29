# Gap list — portfolio vs YO AI Labs

Urutan = dampak ke keputusan recruiter. Jangan menambah fitur di luar daftar ini.

Skor sekarang: ~62%. Tiga teratas yang menahan penerimaan: GitHub, testing, debugging.

Dicek 2026-11-29 terhadap GitHub `aditya-fend`. Bagian 1 dikerjakan sebagian.
Perubahan terverifikasi via `gh api` / `gh repo view`.

Selesai:
- 5 fork dihapus (0 commit atas nama `aditya-fend`). Fork count sekarang 0.
- Bio = "Frontend / UI Engineer. React, TypeScript, SVG/Canvas. Remote."
- Repo baru `canvas-signal` dibuat + push: Canvas 2D, cap 220, `pnpm test` dan `pnpm build` lolos.
- 4 repo utama punya deskripsi + homepage + topics.
- Portfolio di-push ke `aditya-fend/yo-ai-labs-portfolio`.

Belum:
- Pin repository tidak punya GitHub API. Perlu 4 klik manual di https://github.com/aditya-fend.
- README English + screenshot belum diverifikasi isi per repo.
- Commit 4 minggu dan 3 PR shadcn/ui belum dimulai.

## 1. GitHub substantial (2/15) — blocker

- [x] Rapikan repo inti: deskripsi, topics, link live. README English per repo + screenshot: belum diverifikasi
- [x] Hapus fork tanpa kontribusi sendiri (`devtasks`, `kana-dojo`, `story-spark-ai`, `ui`, `perpustakaan-desa-cingkrong`)
- [ ] Commit rutin di repo milik sendiri, minimal 4 minggu, bukan satu burst
- [ ] 3 merged PR ke shadcn/ui — issue kecil, review nyata, tidak sekaligus
- [ ] Pin 4 repo: IntentShield, WorkSpace Pro, canvas-signal, yo-ai-labs-portfolio. Manual, API tidak tersedia
- [x] Bio GitHub = satu kalimat role yang sama dengan situs

## 2. Testing (2/10) — SELESAI 2026-11-29

- [x] Vitest 5.1.2 + jsdom terpasang. 3 suite, 6 test lolos
- [x] Test `SpecStudy`: padding 20, radius 14, grid 8, contrast >= 4.5, state <= 300ms (diexport sbg `SPEC_CRITERIA`)
- [x] Test `ParticleField`: cap 90 + cleanup rAF dan 3 pointer listener saat unmount (`particleCount()` diexport)
- [x] Test data contract: `projects` live URL https, repo github.com, accent hex valid
- [x] README: cara jalan test + definisi lulus
- [x] `.github/workflows/ci.yml`: `pnpm lint`, `pnpm test`, `pnpm build` pada push + PR

Verifikasi: `pnpm test` exit 0 (6/6), `pnpm lint` exit 0, `pnpm build` exit 0 (TS bersih). Commit `bf2ec48`.
Perbaikan ikutan: lint error di `WaveformLab`, `HeroField`, `SvgMorph` diperbaiki.

## 3. Debugging (3/10) — SELESAI 2026-11-29

- [x] Case study publik: symptom, root cause, hypothesis, fix, verification — `src/data/debug-case.ts`
- [x] Sumber nyata: WorkSpace Pro, commit `f66dc0d4` → `db5447d8` → `44e73b06` → `afc2e29e`
- [x] File + gejala: `prisma/schema.prisma`, `src/lib/prisma.ts`, `src/types/next-auth.d.ts`, `.gitignore`
- [x] Section `#debug` di situs + nav link, 4 commit link ke GitHub

Verifikasi: `pnpm build` exit 0, `pnpm lint` exit 0, `pnpm test` 6/6. Commit `44f6921`.

## 4. UI + desain (4/5) — SELESAI 2026-11-29

- [x] Studi singkat: 4 keputusan (type, grid, color, motion) + 3 yang ditolak + 4 token nyata — `src/data/design-study.ts`
- [x] Section `#design` di situs + nav link
- [x] Tidak ada Figma di repo, jadi tidak diklaim. Skill `Figma` di `portfolio.ts` tetap ada — perlu diverifikasi/claim diperbaiki di bagian 5

Verifikasi: `pnpm build` exit 0, `pnpm lint` exit 0, `pnpm test` 6/6. Commit `9e24bb5`.

## 5. English + prosedur verifikasi (8/8) — SELESAI 2026-11-29

- [x] Per proyek: expected behavior, langkah cek, hasil lulus/gagal — `verify` di `src/data/portfolio.ts`, dirender komponen `<Verify>` di `Projects.tsx` (expected + result selalu tampil, langkah di `<details>`)
- [x] Proofread bio, highlights, metadata. Hapus klaim tanpa artefak

Verifikasi: `pnpm lint` exit 0, `pnpm test` 7/7, `pnpm build` exit 0.
Situs live: https://yo-ai-labs-portfolio.vercel.app (HTTP 200, dicek anonim, judul benar, email tampil).

Klaim yang dihapus (tanpa artefak):
- `Figma` dan `Playwright` di skills/ticker — tidak ada file atau tes yang membuktikannya.
- Live URL IntentShield dan WorkSpace Pro — keduanya 404; homepage repo juga dikosongkan.
- `nilaikita` (repo 404), section "Open source" (kontribusi tidak tersisa).
- `perpustakaan-desa-cingkrong`, `devtasks` — fork sudah dihapus, 0 commit.
- Email placeholder `hello@adityafend.dev` → `adityafend@gmail.com`.
- Stats: 6 public repo (dicek via API), 7 test hijau, 2 tahun.

## 6. Reference implementation (8/10)

- [ ] Satu task publik bergaya job: screenshot/mock, spec, kode, kriteria lulus, solusi referensi
- [ ] Task harus bisa dikerjakan orang lain, lalu dicocokkan dengan solusi

## 7. Visual ke spec (10/12)

- [ ] Tambah 1 contoh dari screenshot UI nyata, bukan hanya SVG mockup buatan sendiri
- [ ] Tambah 1 contoh dari diagram alur (bahan: flow IntentShield)

## 8. Complex UI (13/15)

- [ ] Satu alur multi-step: form, validasi, error, sukses, state bisa diulang
- [ ] Sertakan empty, loading, dan error. Bukan hanya happy path

## 9. Sudah cukup — jangan ditambah

- React + TypeScript (14/15)
- SVG / Canvas (9/10)

GitHub dulu. Tanpa itu, sisa daftar tidak mengubah keputusan recruiter.
