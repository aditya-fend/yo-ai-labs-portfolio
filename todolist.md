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

## 3. Debugging (3/10)

- [ ] Satu case study publik: bug nyata, repro, hipotesis, fix, bukti sebelum/sesudah
- [ ] Sumber: bug di IntentShield atau WorkSpace Pro, bukan bug fiktif
- [ ] Sertakan file, gejala, dan commit yang memperbaiki
- [ ] Taruh di situs sebagai section, link ke commit

## 4. UI + desain (4/5)

- [ ] Satu studi singkat: keputusan tipe, grid, warna, dan apa yang ditolak
- [ ] Kalau ada Figma, tampilkan frame sumber di samping hasil. Kalau tidak, jangan klaim Figma

## 5. English + prosedur verifikasi (7/8)

- [ ] Per proyek: expected behavior, langkah cek, hasil lulus/gagal
- [ ] Proofread bio, highlights, dan metadata. Hapus klaim yang tidak punya artefak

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
