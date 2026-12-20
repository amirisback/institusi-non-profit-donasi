# Atomic Phases — Yayasan Cahaya Ilmu Nusantara

Rencana pengerjaan bertahap untuk website Institusi / Non-Profit / Donasi **Yayasan Cahaya Ilmu Nusantara** berbasis Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS v4, dan Serwist PWA.

## Phase 1 — Cleanup, Config & Design System
- Hapus rute template `src/app/demo-encryption/`.
- Sesuaikan `e2e/app.test.ts` (hapus import & blok test `demo-encryption`, perbarui assertion `manifestData.name` menjadi `"Yayasan Cahaya Ilmu Nusantara"`) dan `playwright/app.browser.ts`.
- Perbarui `.env`, `next.config.ts` (konfigurasi aman SVG untuk `next/image`), `src/app/manifest.ts`, `src/app/sitemap.ts`, `src/lib/seo.ts`.
- Terapkan design tokens Humanitarian Emerald (`#065f46` / dark `#34d399`) & Warm Amber (`#b45309` / dark `#fbbf24`) di `src/app/globals.css` dan `src/app/layout.tsx`.
- Perbarui `src/dictionaries/id.json` & `src/dictionaries/en.json` dengan struktur key identik dan tetap mempertahankan seluruh top-level key eksisting.

## Phase 2 — Data Dummy, Domain Helpers & Unit Tests
- Tambah data JSON/TS di `src/data/`:
  - `foundation.ts` (profil, sejarah, visi-misi, pengurus, legalitas, rekening resmi)
  - `programs.json` (6 kampanye donasi dengan cerita penerima manfaat, rincian anggaran, update penyaluran)
  - `transparency.json` (laporan keuangan kuartalan, alokasi pos program, mutasi audit)
  - `announcements.json` (pengumuman resmi & agenda dengan status pinned)
- Tambah pure helpers `src/lib/nonprofit.ts` (kalkulasi progress, masking anonim/Hamba Allah, agregasi transparansi, generator kode registrasi & kuitansi, pembuat PDF laporan minimal).
- Tambah store `localStorage` aman SSR di `src/lib/storage.ts`.
- Tulis unit test `src/lib/__tests__/nonprofit.test.ts`.

## Phase 3 — Aset Visual & Komponen Shared
- Buat ilustrasi SVG humanis orisinal di `public/images/` (dirender dengan `next/image`) dan perbarui ikon SVG aplikasi.
- Buat library ikon inline `src/app/_components/icons.tsx` (tanpa menambah dependency).
- Bangun komponen shared: `site-header`, `site-footer`, `donation-progress`, `campaign-card`, `transparency-chart` (Donut & Bar SVG murni), `announcement-card`, `copy-button`.
- Biarkan `theme-switcher.tsx` & `language-switcher.tsx` tetap ada di repo namun tidak ditampilkan di UI utama.

## Phase 4 — Implementasi Seluruh Halaman
- `/` — Homepage (hero, ringkasan dampak, program unggulan, ringkasan transparansi, pengumuman terbaru, CTA ganda).
- `/profil` — Sejarah, visi-misi, struktur pengurus, legalitas resmi, kontak sekretariat.
- `/donasi` — Katalog program & form donasi interaktif (nominal cepat/custom, satu kali vs rutin, opsi Hamba Allah, QRIS/transfer resmi, update progress real-time di `localStorage`).
- `/program/[slug]` — Detail kampanye dengan cerita, rincian anggaran, update penyaluran, doa donatur, CTA donasi cepat.
- `/transparansi` — Dashboard keuangan per periode, visualisasi alokasi & tren, tabel mutasi audit, unduh laporan PDF simulasi.
- `/pengumuman` — Papan pengumuman resmi dengan badge pinned, filter kategori, pencarian instan, detail edaran.
- `/pendaftaran` — Form online Relawan / Penerima Beasiswa / Mitra Desa dengan validasi & nomor registrasi otomatis di `localStorage`.

## Phase 5 — Verifikasi & Git Push
- Jalankan `bun run format`, `bun run typecheck`, `bun run lint`, `bun test`, `bun run build`.
- Audit kontras, responsivitas mobile-first, dan pastikan tanpa warning suppression (`@ts-ignore`, `eslint-disable`, `any`).
- Commit atomic dan push ke `origin master`.
