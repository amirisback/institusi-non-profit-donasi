## 🧠 Context

- **Nama Website:** Diserahkan ke AI (sesuai contoh yayasan / sekolah / pesantren / panti / LSM / organisasi masyarakat)
- **Jenis Website:** Institusi / Non-Profit / Donasi
- **Bentuk:** Profil lembaga, laporan transparansi dana, pengumuman resmi, dan form donasi/pendaftaran.
- **Alasan:** Membangun kepercayaan publik/donatur dan mempermudah penggalangan dana atau layanan informasi.
- **Cocok Untuk:** Yayasan, sekolah, pesantren, panti, LSM, organisasi masyarakat.
- **Objective:** Membangun website Institusi / Non-Profit / Donasi yang terpercaya dan transparan dengan profil lembaga, laporan transparansi dana, papan pengumuman resmi, serta form donasi dan pendaftaran online.
- **Project Base:** Repository ini (`Init-nextjs-app`) — sudah ter-setup dengan Next.js 16, Tailwind CSS v4, TypeScript strict, Serwist PWA
- **Target Audience:** Donatur publik, orang tua/wali, relawan, penerima manfaat, dan masyarakat umum yang membutuhkan informasi resmi serta kanal kontribusi tepercaya.
- **Tujuan Bisnis:** Membangun kepercayaan publik dan donatur melalui transparansi dana yang jelas serta mempermudah penggalangan donasi maupun layanan informasi & pendaftaran secara digital.

## 📋 Requirements

### Halaman yang dibutuhkan

1. **Homepage** (`/`) — Hero profil & misi lembaga, ringkasan dampak (penerima manfaat, total dana tersalurkan, program aktif), program penggalangan dana unggulan, pengumuman resmi terbaru, dan CTA Donasi / Pendaftaran.
2. **Profil & Legalitas Lembaga** (`/profil`) — Sejarah berdiri, visi-misi, struktur pengurus, izin operasional / akta yayasan, dan alamat resmi lembaga.
3. **Program & Donasi** (`/donasi` & `/program/[slug]`) — Daftar program sosial/pendidikan dengan progress bar dana terkumpul, cerita penerima manfaat, update penyaluran, daftar doa/dukungan donatur, dan form donasi cepat.
4. **Laporan Transparansi Dana** (`/transparansi`) — Ringkasan penerimaan vs penyaluran dana per periode, breakdown alokasi per pos program, tabel mutasi/audit ringkas, dan tombol unduh laporan PDF (simulasi).
5. **Pengumuman Resmi & Kegiatan** (`/pengumuman`) — Papan pengumuman penting lembaga (jadwal pendaftaran, laporan kegiatan, edaran resmi) dengan filter kategori dan pencarian.
6. **Pendaftaran Online (Relawan / Santri / Siswa / Penerima Manfaat)** (`/pendaftaran`) — Formulir pendaftaran terstruktur dengan validasi data dan bukti nomor registrasi otomatis.

### Fitur Utama
- [ ] Kartu program donasi dengan progress bar target dana & persentase capaian real-time
- [ ] Form donasi interaktif (pilihan nominal cepat/custom, opsi donasi anonim, doa/pesan, pilihan QRIS/rekening resmi lembaga, simulasi konfirmasi yang langsung memperbarui progress)
- [ ] Dashboard & tabel laporan transparansi keuangan/penyaluran dana per periode
- [ ] Papan pengumuman resmi terstruktur dengan kategori dan penanda pengumuman penting (pinned)
- [ ] Form pendaftaran online (relawan/siswa/peserta) dengan generasi kode pendaftaran otomatis

### Desain & UI

- **Style:** Trustworthy Institutional & Warm Humanitarian — Serahkan ke AI sesuaikan dengan Thema Website
- **Color Palette:** Tenang, jujur, humanis, dan mudah dibaca semua usia — Serahkan ke AI sesuaikan dengan Thema Website
- **Typography:** Gunakan Geist (sudah setup) atau font lain dari Google Fonts yang sangat ramah baca
- **Layout:** Mobile-first, responsive, aksesibilitas tinggi
- **Dark Mode:** Wajib support

### Referensi Web
- Website lembaga sosial, yayasan pendidikan, dan platform donasi transparan yang menonjolkan akuntabilitas laporan dana dan kemudahan berdonasi lewat HP.
