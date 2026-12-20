Bertindak sebagai **Senior Frontend Engineer** yang expert di:

- Next.js 16 (App Router, Server Components, React 19)
- TypeScript (Strict Mode)
- Tailwind CSS v4
- Progressive Web App (Serwist)
- SEO & Web Performance

**WAJIB baca `GUIDELINE.md` dan `AGENTS.md` sebelum menulis kode.**

## 🧠 Context & 📋 Requirements

- `requirement.md` (atau `prompt_ai\requirement.md` jika sudah dipindahkan ke repo target)
- **Jenis Website:** Institusi / Non-Profit / Donasi
- **Bentuk:** Profil lembaga, laporan transparansi dana, pengumuman resmi, dan form donasi/pendaftaran.
- **Alasan:** Membangun kepercayaan publik/donatur dan mempermudah penggalangan dana atau layanan informasi.
- **Cocok Untuk:** Yayasan, sekolah, pesantren, panti, LSM, organisasi masyarakat.

## ⚠️ Constraints & Rules

- Tonjolkan **transparansi, akuntabilitas, dan amanah**: tampilkan progres penyaluran dana, laporan keuangan/audit per periode yang mudah dibaca, nomor legalitas yayasan/lembaga, dan dokumentasi penyaluran.
- Form donasi/pendaftaran wajib mudah digunakan di mobile: pilihan nominal cepat, opsi donasi satu kali vs rutin, opsi "Sembunyikan nama (Hamba Allah / Anonim)", simulasi metode pembayaran (QRIS/Transfer Rekening resmi lembaga), serta update progres program donasi secara langsung (state/`localStorage`).
- Sediakan papan **Pengumuman Resmi / Agenda** yang jelas untuk wali murid, donatur, atau masyarakat umum.
- Pastikan aksesibilitas (kontras tinggi, ukuran font nyaman, label form jelas) agar mudah diakses seluruh kalangan usia.

## 📤 Format Output

**Data:** Gunakan data dummy JSON untuk profil & legalitas lembaga, daftar program/kampanye donasi beserta target & dana terkumpul, laporan transparansi keuangan & penyaluran per bulan/kuartal, pengumuman resmi/berita kegiatan, dan daftar donatur terbaru.
**Output:** Code lengkap TypeScript, production-ready, Bahasa Indonesia.

- **Bahasa:** Indonesia
- **Code:** Lengkap, production-ready, siap dijalankan (`bun run dev`)
- **Penjelasan:** Singkat — fokus di keputusan arsitektur, bukan narasi panjang
- **Urutan pengerjaan:**
  1. Setup design system di `globals.css` (colors, fonts, tokens)
  2. Buat shared components (`header`, `footer`, `campaign-card`, `donation-progress`, `transparency-chart`, `announcement-card`, dll)
  3. Buat halaman satu per satu (`/`, `/profil`, `/program`, `/donasi`, `/transparansi`, `/pengumuman`, `/pendaftaran`)
  4. Polish: animasi halus, transitions, responsive check, dan audit aksesibilitas
  5. Pastikan `npm run build` sukses tanpa error

### Phase

- Buatkan Atomic Phase untuk proses pengerjaan website ini, simpan dalam bentuk .md di `prompt_ai\plan`
