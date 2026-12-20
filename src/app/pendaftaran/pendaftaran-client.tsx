"use client";

import { useState, type FormEvent } from "react";
import {
  formatDateId,
  generateRegistrationCode,
  type RegistrationRole,
  type StoredRegistration,
} from "@/lib/nonprofit";
import { saveRegistration, useStoredRegistrations } from "@/lib/storage";
import { CopyButton } from "@/app/_components/copy-button";
import { CheckIcon, ShieldCheckIcon } from "@/app/_components/icons";

const ROLE_OPTIONS: Array<{
  id: RegistrationRole;
  title: string;
  description: string;
  institutionLabel: string;
  institutionPlaceholder: string;
  idLabel: string;
}> = [
  {
    id: "relawan",
    title: "Relawan Pengajar",
    description:
      "Bergabung mengajar literasi, numerasi, atau kelola taman baca.",
    institutionLabel: "Kampus / Profesi / Instansi",
    institutionPlaceholder: "Contoh: Mahasiswa Pendidikan / Guru Honorer",
    idLabel: "NIK / Nomor KTP (Simulasi)",
  },
  {
    id: "beasiswa",
    title: "Penerima Beasiswa",
    description: "Pengajuan beasiswa yatim & dhuafa jenjang SD, SMP, SMA/SMK.",
    institutionLabel: "Nama Sekolah Asal & Kelas",
    institutionPlaceholder: "Contoh: MTs Al-Hikmah Garut, Kelas 8",
    idLabel: "NISN / Nomor Induk Siswa",
  },
  {
    id: "mitra",
    title: "Mitra Desa / Sekolah",
    description:
      "Pengajuan pojok baca, renovasi kelas, atau pelatihan guru lokal.",
    institutionLabel: "Nama Desa / Lembaga / Sekolah",
    institutionPlaceholder: "Contoh: Komite SDN Sukamaju, Kec. Tarogong",
    idLabel: "Nomor Registrasi Sekolah / Desa",
  },
];

const ROLE_LABELS: Record<RegistrationRole, string> = {
  relawan: "Relawan Pengajar",
  beasiswa: "Penerima Beasiswa",
  mitra: "Mitra Desa / Sekolah",
};

interface FieldErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  city?: string;
  institution?: string;
  idNumber?: string;
  motivation?: string;
  consent?: string;
}

export function PendaftaranClient() {
  const registrations = useStoredRegistrations();

  const [role, setRole] = useState<RegistrationRole>("relawan");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [institution, setInstitution] = useState("");
  const [idNumber, setIdNumber] = useState("");
  const [motivation, setMotivation] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submittedRecord, setSubmittedRecord] =
    useState<StoredRegistration | null>(null);

  const activeRoleConfig =
    ROLE_OPTIONS.find((item) => item.id === role) ?? ROLE_OPTIONS[0];

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    if (fullName.trim().length < 3) {
      next.fullName = "Nama lengkap minimal 3 karakter.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Masukkan alamat email yang valid.";
    }
    if (phone.replace(/\D/g, "").length < 9) {
      next.phone = "Nomor WhatsApp/telepon minimal 9 digit.";
    }
    if (city.trim().length < 2) {
      next.city = "Kota/kabupaten domisili wajib diisi.";
    }
    if (institution.trim().length < 3) {
      next.institution = "Kolom ini wajib diisi dengan jelas.";
    }
    if (idNumber.trim().length < 5) {
      next.idNumber = "Nomor identitas minimal 5 karakter.";
    }
    if (motivation.trim().length < 20) {
      next.motivation = "Tuliskan alasan atau kebutuhan minimal 20 karakter.";
    }
    if (!consent) {
      next.consent = "Harap centang pernyataan kebenaran data.";
    }
    return next;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const record: StoredRegistration = {
      id: `${Date.now()}`,
      registrationCode: generateRegistrationCode(role),
      role,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      city: city.trim(),
      institution: institution.trim(),
      idNumber: idNumber.trim(),
      motivation: motivation.trim(),
      createdAt: new Date().toISOString(),
    };

    saveRegistration(record);
    setSubmittedRecord(record);
    setErrors({});
    setFullName("");
    setEmail("");
    setPhone("");
    setCity("");
    setInstitution("");
    setIdNumber("");
    setMotivation("");
    setConsent(false);
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
      <section className="lg:col-span-7">
        <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8">
          <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
            Formulir Pendaftaran Online
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Tidak dipungut biaya apa pun. Bukti nomor registrasi otomatis
            diterbitkan setelah pengiriman berhasil.
          </p>

          {submittedRecord ? (
            <div className="mt-6 space-y-5 rounded-2xl border border-primary/30 bg-secondary/75 p-6">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-extrabold text-foreground">
                    Pendaftaran Berhasil Diterima!
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Simpan nomor registrasi resmi Anda sebagai bukti untuk
                    pemantauan tahap verifikasi oleh tim sekretariat.
                  </p>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                  Nomor Registrasi Otomatis
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold tracking-wide text-primary">
                  {submittedRecord.registrationCode}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Jalur: {ROLE_LABELS[submittedRecord.role]} ·{" "}
                  {submittedRecord.fullName}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <CopyButton
                  value={submittedRecord.registrationCode}
                  label="Salin Kode Registrasi"
                  copiedLabel="Kode Disalin"
                />
                <button
                  type="button"
                  onClick={() => setSubmittedRecord(null)}
                  className="inline-flex min-h-9 items-center rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground hover:opacity-92"
                >
                  Buat Pendaftaran Baru
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
              {/* Role Selection */}
              <fieldset>
                <legend className="text-sm font-bold text-foreground">
                  1. Pilih Jalur Pendaftaran
                </legend>
                <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {ROLE_OPTIONS.map((option) => {
                    const active = role === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setRole(option.id);
                          setErrors({});
                        }}
                        aria-pressed={active}
                        className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                          active
                            ? "border-primary bg-secondary text-primary"
                            : "border-border bg-background text-foreground hover:border-primary/40"
                        }`}
                      >
                        <span className="text-sm font-bold">
                          {option.title}
                        </span>
                        <span className="mt-1 text-xs leading-snug text-muted-foreground">
                          {option.description}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-fullname"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Nama Lengkap <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="reg-fullname"
                    type="text"
                    autoComplete="name"
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                    placeholder="Nama sesuai dokumen resmi"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-city"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Kota / Kabupaten <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="reg-city"
                    type="text"
                    value={city}
                    onChange={(event) => setCity(event.target.value)}
                    placeholder="Contoh: Garut, Jawa Barat"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.city && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.city}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-email"
                    className="block text-sm font-semibold text-foreground"
                  >
                    Email Aktif <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="nama@contoh.id"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-phone"
                    className="block text-sm font-semibold text-foreground"
                  >
                    No. WhatsApp / Telepon{" "}
                    <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    placeholder="0812-xxxx-xxxx"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="reg-institution"
                    className="block text-sm font-semibold text-foreground"
                  >
                    {activeRoleConfig.institutionLabel}{" "}
                    <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="reg-institution"
                    type="text"
                    value={institution}
                    onChange={(event) => setInstitution(event.target.value)}
                    placeholder={activeRoleConfig.institutionPlaceholder}
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.institution && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.institution}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="reg-idnumber"
                    className="block text-sm font-semibold text-foreground"
                  >
                    {activeRoleConfig.idLabel}{" "}
                    <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="reg-idnumber"
                    type="text"
                    value={idNumber}
                    onChange={(event) => setIdNumber(event.target.value)}
                    placeholder="Masukkan nomor identitas"
                    className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  {errors.idNumber && (
                    <p className="mt-1 text-xs font-medium text-destructive">
                      {errors.idNumber}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="reg-motivation"
                  className="block text-sm font-semibold text-foreground"
                >
                  Motivasi / Deskripsi Kebutuhan{" "}
                  <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="reg-motivation"
                  rows={4}
                  value={motivation}
                  onChange={(event) => setMotivation(event.target.value)}
                  placeholder="Ceritakan secara singkat motivasi Anda bergabung atau kondisi kebutuhan pendidikan/desa..."
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
                {errors.motivation && (
                  <p className="mt-1 text-xs font-medium text-destructive">
                    {errors.motivation}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-3.5">
                  <input
                    id="reg-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(event) => setConsent(event.target.checked)}
                    className="mt-0.5 h-5 w-5 rounded border-input accent-primary"
                  />
                  <label
                    htmlFor="reg-consent"
                    className="cursor-pointer text-xs leading-relaxed text-foreground"
                  >
                    Saya menyatakan data yang diisi benar dan bersedia dihubungi
                    oleh sekretariat resmi Yayasan Cahaya Ilmu Nusantara untuk
                    proses verifikasi.
                  </label>
                </div>
                {errors.consent && (
                  <p className="text-xs font-medium text-destructive">
                    {errors.consent}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-primary px-6 text-base font-bold text-primary-foreground shadow-sm transition-opacity hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Kirim Pendaftaran & Buat Kode
              </button>
            </form>
          )}
        </div>
      </section>

      <aside className="space-y-6 lg:col-span-5">
        <div className="rounded-3xl border border-border bg-card p-6">
          <h3 className="text-base font-extrabold text-foreground">
            Alur Verifikasi Pendaftaran
          </h3>
          <ol className="mt-4 space-y-4 text-sm">
            {[
              {
                step: "1",
                title: "Pengisian & Nomor Otomatis",
                desc: "Dapatkan kode registrasi unik segera setelah formulir dikirim.",
              },
              {
                step: "2",
                title: "Verifikasi Administrasi (3–7 hari kerja)",
                desc: "Tim sekretariat memeriksa kelengkapan data dan kesesuaian jalur.",
              },
              {
                step: "3",
                title: "Wawancara / Survei Lapangan",
                desc: "Dilaksanakan secara daring atau bersama perangkat desa/komite sekolah.",
              },
              {
                step: "4",
                title: "Pengumuman Resmi",
                desc: "Hasil seleksi diumumkan pada papan Pengumuman portal resmi ini.",
              },
            ].map((item) => (
              <li key={item.step} className="flex items-start gap-3">
                <span className="tabular-nums flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-extrabold text-primary">
                  {item.step}
                </span>
                <div>
                  <p className="font-bold text-foreground">{item.title}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-5 flex items-start gap-2 rounded-xl border border-primary/20 bg-secondary/70 p-3 text-xs text-secondary-foreground">
            <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              Seluruh proses pendaftaran{" "}
              <strong>100% gratis tanpa pungutan biaya</strong>.
            </span>
          </div>
        </div>

        {/* Saved Registrations History */}
        <div className="rounded-3xl border border-border bg-card p-6">
          <h3 className="text-base font-extrabold text-foreground">
            Riwayat Pendaftaran di Perangkat Ini
          </h3>
          {registrations.length === 0 ? (
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
              Belum ada pendaftaran tersimpan di peramban ini. Nomor registrasi
              otomatis akan tampil di sini setelah Anda mengirim formulir.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {registrations.map((entry) => (
                <li
                  key={entry.id}
                  className="rounded-xl border border-border bg-muted/40 p-3.5 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-bold text-primary">
                      {entry.registrationCode}
                    </span>
                    <span className="rounded-full bg-secondary px-2 py-0.5 font-semibold text-primary">
                      {ROLE_LABELS[entry.role]}
                    </span>
                  </div>
                  <p className="mt-1 font-bold text-foreground">
                    {entry.fullName}
                  </p>
                  <p className="text-muted-foreground">
                    {entry.institution} · {entry.city}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">
                    Diajukan {formatDateId(entry.createdAt)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
}
