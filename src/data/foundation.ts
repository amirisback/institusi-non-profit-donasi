export interface LegalDocument {
  id: string;
  title: string;
  number: string;
  issuer: string;
  date: string;
  status: string;
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  division: "Pembina" | "Pengawas" | "Pengurus Harian";
  background: string;
}

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
}

export interface OfficialBankAccount {
  id: string;
  bankName: string;
  bankShort: string;
  accountNumber: string;
  accountHolder: string;
  branch: string;
}

export interface ImpactMetric {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export const FOUNDATION_PROFILE = {
  name: "Yayasan Cahaya Ilmu Nusantara",
  shortName: "Cahaya Ilmu",
  foundedYear: 2016,
  tagline: "Menyala Bersama untuk Pendidikan & Kemanusiaan Nusantara",
  vision:
    "Mewujudkan generasi Indonesia yang berilmu, berakhlak, dan berdaya melalui akses pendidikan yang setara, transparan, dan berkelanjutan di seluruh pelosok daerah.",
  missions: [
    "Menyalurkan beasiswa pendidikan berkelanjutan bagi anak yatim dan keluarga dhuafa dari jenjang SD hingga perguruan tinggi.",
    "Membangun serta merawat perpustakaan desa dan ruang belajar ramah anak sebagai pusat literasi komunitas.",
    "Memberdayakan relawan pengajar muda melalui pelatihan pedagogi, pendampingan kurikulum, dan penempatan terukur.",
    "Menjaga standar akuntabilitas dan transparansi penuh dalam setiap pencatatan, audit, serta pelaporan dana publik.",
  ],
  values: [
    {
      title: "Amanah",
      description:
        "Setiap rupiah yang dititipkan dikelola sesuai akad program tanpa pengalihan sepihak.",
    },
    {
      title: "Transparan",
      description:
        "Laporan arus kas, bukti penyaluran, dan opini audit independen terbuka diakses publik setiap kuartal.",
    },
    {
      title: "Setara",
      description:
        "Bantuan pendidikan diberikan berdasarkan kebutuhan riil tanpa diskriminasi suku, asal daerah, atau latar belakang.",
    },
    {
      title: "Berkelanjutan",
      description:
        "Program dirancang membangun kemandirian sekolah, guru lokal, dan keluarga penerima manfaat.",
    },
  ],
  history:
    "Berawal dari sebuah taman baca sederhana berkapasitas 120 buku di pinggiran Bogor pada tahun 2016, sekelompok guru honorer dan alumni perguruan tinggi tergerak mendirikan Yayasan Cahaya Ilmu Nusantara. Dalam satu dekade, gerakan kecil ini tumbuh menjadi lembaga pendidikan nirlaba resmi yang bermitra dengan 42 desa binaan di 11 provinsi, didukung oleh ribuan donatur individu dan ratusan relawan pengajar aktif.",
  secretariat: {
    address:
      "Jl. Kemang Timur No. 48, RT 004/RW 003, Kel. Bangka, Kec. Mampang Prapatan, Jakarta Selatan, DKI Jakarta 12730",
    phone: "(021) 7194-8820",
    whatsapp: "0811-8840-2016",
    email: "sekretariat@cahayailmu.or.id",
    financeEmail: "audit@cahayailmu.or.id",
    hours: "Senin–Jumat: 08.00–17.00 WIB · Sabtu: 09.00–13.00 WIB",
  },
  auditHighlight:
    "Opini Wajar Tanpa Pengecualian (WTP) 2023–2025 oleh KAP Santoso & Rekan",
} as const;

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: "beneficiaries",
    label: "Penerima Manfaat",
    value: "8.420+",
    detail: "Siswa yatim, dhuafa, & warga desa literasi",
  },
  {
    id: "disbursed",
    label: "Total Dana Tersalurkan",
    value: "Rp6,8 M",
    detail: "Akumulasi penyaluran teraudit 2016–2026",
  },
  {
    id: "programs",
    label: "Program Aktif",
    value: "42 Desa",
    detail: "Tersebar di 11 provinsi binaan",
  },
  {
    id: "volunteers",
    label: "Relawan Terdaftar",
    value: "615",
    detail: "Pengajar muda, pustakawan, & fasilitator",
  },
];

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: "akta",
    title: "Akta Pendirian Yayasan",
    number: "No. 14 / 12 Maret 2016",
    issuer: "Notaris H. Darmawan Putra, S.H., M.Kn. (Jakarta Selatan)",
    date: "12 Maret 2016",
    status: "Aktif & Sah",
  },
  {
    id: "kemenkumham",
    title: "SK Pengesahan Kemenkumham RI",
    number: "AHU-0018427.AH.01.04.Tahun 2016",
    issuer: "Kementerian Hukum dan Hak Asasi Manusia RI",
    date: "21 Maret 2016",
    status: "Terdaftar Resmi",
  },
  {
    id: "dinsos",
    title: "Izin Operasional Dinas Sosial",
    number: "460/128/Dinsos-JKT/2023",
    issuer: "Dinas Sosial Provinsi DKI Jakarta",
    date: "04 Mei 2023 (berlaku s.d. 2028)",
    status: "Aktif",
  },
  {
    id: "npwp",
    title: "NPWP Badan Lembaga",
    number: "03.418.729.4-019.000",
    issuer: "KPP Pratama Jakarta Mampang Prapatan",
    date: "18 April 2016",
    status: "Taat Pajak",
  },
  {
    id: "kap",
    title: "Audit Keuangan Independen",
    number: "KAP-SR/2025/VII-094",
    issuer: "Kantor Akuntan Publik Santoso & Rekan",
    date: "14 Februari 2026 (Buku 2025)",
    status: "Opini WTP",
  },
];

export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: "b1",
    name: "Prof. Dr. H. Ahmad Hidayat, M.Pd.",
    role: "Ketua Dewan Pembina",
    division: "Pembina",
    background:
      "Guru besar kebijakan pendidikan dasar & penasihat literasi nasional.",
  },
  {
    id: "b2",
    name: "Hj. Ratna Kumalasari, S.Psi.",
    role: "Anggota Dewan Pembina",
    division: "Pembina",
    background:
      "Psikolog perkembangan anak dan penggerak sekolah ramah anak sejak 2008.",
  },
  {
    id: "b3",
    name: "Drs. Bambang Sutrisno, Ak., CA.",
    role: "Ketua Dewan Pengawas",
    division: "Pengawas",
    background:
      "Akuntan publik senior dengan spesialisasi tata kelola organisasi nirlaba.",
  },
  {
    id: "b4",
    name: "Ir. Nadia Prameswari, M.M.",
    role: "Anggota Dewan Pengawas",
    division: "Pengawas",
    background:
      "Auditor internal independen & pengamat filantropi berbasis komunitas.",
  },
  {
    id: "b5",
    name: "M. Fadli Ramadhan, S.Pd.",
    role: "Ketua Umum Pengurus",
    division: "Pengurus Harian",
    background:
      "Mantan guru honorer pedalaman & koordinator program beasiswa nasional.",
  },
  {
    id: "b6",
    name: "Siti Nurhaliza, S.E.",
    role: "Bendahara Umum",
    division: "Pengurus Harian",
    background:
      "Manajer keuangan lembaga sosial bersertifikat PSAK 45 / ISAK 35.",
  },
  {
    id: "b7",
    name: "Raka Pratama, S.Kom.",
    role: "Sekretaris & Sistem Transparansi",
    division: "Pengurus Harian",
    background:
      "Pengelola data penerima manfaat dan publikasi dashboard laporan terbuka.",
  },
  {
    id: "b8",
    name: "dr. Dewi Kartika",
    role: "Koordinator Relawan & Gizi Sekolah",
    division: "Pengurus Harian",
    background:
      "Penanggung jawab kesehatan dasar dan program makanan tambahan siswa.",
  },
];

export const MILESTONES: MilestoneItem[] = [
  {
    year: "2016",
    title: "Taman Baca Pertama & Legalitas",
    description:
      "Resmi mengantongi SK Kemenkumham dan membuka rumah baca pertama dengan 120 buku di Bogor Selatan.",
  },
  {
    year: "2019",
    title: "500 Beasiswa Anak Yatim & Dhuafa",
    description:
      "Meluncurkan program Beasiswa Pelita Negeri mencakup biaya sekolah, seragam, dan pendampingan belajar.",
  },
  {
    year: "2022",
    title: "Ekspansi 25 Perpustakaan Desa",
    description:
      "Berkolaborasi bersama pemerintah desa membangun pojok literasi di NTT, Sulawesi Selatan, dan Maluku.",
  },
  {
    year: "2024",
    title: "Portal Transparansi Digital",
    description:
      "Menghadirkan laporan arus kas per kuartal dan arsip audit KAP terbuka untuk seluruh donatur publik.",
  },
  {
    year: "2026",
    title: "42 Desa Binaan & 8.420+ Penerima",
    description:
      "Memperluas jaringan 615 relawan pengajar serta merintis laboratorium komputer bertenaga surya.",
  },
];

export const OFFICIAL_BANK_ACCOUNTS: OfficialBankAccount[] = [
  {
    id: "bsi",
    bankName: "Bank Syariah Indonesia (BSI)",
    bankShort: "BSI",
    accountNumber: "7184 9200 1608",
    accountHolder: "Yayasan Cahaya Ilmu Nusantara",
    branch: "KC Jakarta Kemang",
  },
  {
    id: "mandiri",
    bankName: "Bank Mandiri",
    bankShort: "Mandiri",
    accountNumber: "124 00 0982411 6",
    accountHolder: "Yayasan Cahaya Ilmu Nusantara",
    branch: "KCP Mampang Prapatan",
  },
  {
    id: "bri",
    bankName: "Bank Rakyat Indonesia (BRI)",
    bankShort: "BRI",
    accountNumber: "0341 01 002847 30 9",
    accountHolder: "Yayasan Cahaya Ilmu Nusantara",
    branch: "KC Jakarta Selatan",
  },
];
