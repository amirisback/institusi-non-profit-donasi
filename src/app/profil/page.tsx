import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import {
  BOARD_MEMBERS,
  FOUNDATION_PROFILE,
  LEGAL_DOCUMENTS,
  MILESTONES,
} from "@/data/foundation";
import { CopyButton } from "@/app/_components/copy-button";
import {
  ArrowRightIcon,
  ClockIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "@/app/_components/icons";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getCurrentDictionary();
  return generatePageSeo({
    title: "Profil & Legalitas Lembaga",
    description:
      "Sejarah, visi misi, susunan pengurus, dokumen legalitas resmi Kemenkumham & izin operasional, serta kontak sekretariat Yayasan Cahaya Ilmu Nusantara.",
    locale,
    pathname: "/profil",
  });
}

export default function ProfilPage() {
  const divisions: Array<"Pembina" | "Pengawas" | "Pengurus Harian"> = [
    "Pembina",
    "Pengawas",
    "Pengurus Harian",
  ];

  return (
    <main className="flex-1">
      {/* Page Hero */}
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            Profil Institusi
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {FOUNDATION_PROFILE.name}
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {FOUNDATION_PROFILE.history}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#legalitas"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-primary/25 bg-secondary px-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <ShieldCheckIcon className="h-4 w-4" />
              <span>Lihat Legalitas Resmi</span>
            </a>
            <Link
              href="/transparansi"
              className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-border bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
            >
              <span>Laporan Transparansi</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-2xl border border-primary/25 bg-secondary/70 p-6 sm:p-8 lg:col-span-5">
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase">
              Visi Lembaga
            </h2>
            <p className="mt-3 text-lg font-bold leading-relaxed text-foreground sm:text-xl">
              “{FOUNDATION_PROFILE.vision}”
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {FOUNDATION_PROFILE.values.map((val) => (
                <div
                  key={val.title}
                  className="rounded-xl border border-border bg-card p-3.5"
                >
                  <p className="text-sm font-bold text-primary">{val.title}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {val.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6 sm:p-8 lg:col-span-7">
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase">
              Misi Strategis
            </h2>
            <ol className="mt-4 space-y-4">
              {FOUNDATION_PROFILE.missions.map((mission, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground tabular-nums">
                    {idx + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-foreground sm:text-base">
                    {mission}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="border-y border-border bg-muted/40">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Jejak Langkah 2016–2026
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-5">
            {MILESTONES.map((step) => (
              <div
                key={step.year}
                className="rounded-2xl border border-border bg-card p-5"
              >
                <span className="tabular-nums inline-block rounded-lg bg-accent-soft px-2.5 py-1 text-sm font-extrabold text-accent-soft-foreground">
                  {step.year}
                </span>
                <h3 className="mt-3 text-base font-bold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Structure of Board */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
            Struktur Pengurus Yayasan
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            Dipimpin secara kolektif oleh Dewan Pembina, Dewan Pengawas
            independen, serta Pengurus Harian sesuai UU Yayasan.
          </p>
        </div>

        <div className="mt-8 space-y-8">
          {divisions.map((division) => {
            const members = BOARD_MEMBERS.filter(
              (member) => member.division === division
            );
            return (
              <div key={division}>
                <h3 className="text-sm font-bold tracking-wider text-primary uppercase">
                  Dewan / {division}
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {members.map((member) => (
                    <div
                      key={member.id}
                      className="rounded-2xl border border-border bg-card p-5"
                    >
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-sm font-extrabold text-primary">
                        {member.name
                          .replace(
                            /^(Prof\.|Dr\.|H\.|Hj\.|Drs\.|Ir\.|dr\.)\s*/g,
                            ""
                          )
                          .slice(0, 2)
                          .toUpperCase()}
                      </div>
                      <p className="mt-3 text-base font-bold text-foreground">
                        {member.name}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-accent">
                        {member.role}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {member.background}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Legality & Permits */}
      <section
        id="legalitas"
        className="scroll-mt-20 border-t border-border bg-muted/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              Legalitas Resmi & Akreditasi
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Seluruh dokumen perizinan dan hasil audit keuangan dapat
              diverifikasi langsung di kantor sekretariat kami.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
            {LEGAL_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-start"
              >
                <div className="min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-base font-bold text-foreground">
                      {doc.title}
                    </h3>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-primary">
                      {doc.status}
                    </span>
                  </div>
                  <p className="break-all font-mono text-sm font-semibold text-foreground">
                    {doc.number}
                  </p>
                  <p className="text-xs text-muted-foreground">{doc.issuer}</p>
                  <p className="text-xs text-muted-foreground">
                    Tanggal: {doc.date}
                  </p>
                </div>
                <CopyButton
                  value={doc.number}
                  label="Salin Nomor"
                  copiedLabel="Disalin"
                  className="shrink-0"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secretariat Contact */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="rounded-3xl border border-border bg-card p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground">
                Kantor Sekretariat Resmi
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Kami menyambut kunjungan donatur, orang tua/wali penerima
                beasiswa, mitra sekolah, maupun jurnalis pada jam layanan resmi.
              </p>
              <dl className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <dt className="font-semibold text-foreground">Alamat</dt>
                    <dd className="text-muted-foreground">
                      {FOUNDATION_PROFILE.secretariat.address}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <PhoneIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <dt className="font-semibold text-foreground">
                      Telepon & WhatsApp Layanan
                    </dt>
                    <dd className="tabular-nums text-muted-foreground">
                      {FOUNDATION_PROFILE.secretariat.phone} · WhatsApp{" "}
                      {FOUNDATION_PROFILE.secretariat.whatsapp}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MailIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <dt className="font-semibold text-foreground">
                      Surat Elektronik Resmi
                    </dt>
                    <dd className="text-muted-foreground">
                      {FOUNDATION_PROFILE.secretariat.email} (umum) ·{" "}
                      {FOUNDATION_PROFILE.secretariat.financeEmail} (audit &
                      keuangan)
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <dt className="font-semibold text-foreground">
                      Jam Operasional
                    </dt>
                    <dd className="text-muted-foreground">
                      {FOUNDATION_PROFILE.secretariat.hours}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-primary/20 bg-secondary/75 p-6 lg:col-span-6">
              <h3 className="text-lg font-bold text-foreground">
                Ingin Berkunjung atau Bermitra?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Sekolah, pemerintah desa, atau komunitas yang ingin mengajukan
                kerja sama perpustakaan desa dan beasiswa dapat mengisi formulir
                pendaftaran daring resmi.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/pendaftaran"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-92"
                >
                  Ajukan Kemitraan / Daftar
                </Link>
                <Link
                  href="/donasi"
                  className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border bg-card px-5 text-sm font-semibold text-foreground transition-colors hover:border-primary/40"
                >
                  Salurkan Donasi
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
