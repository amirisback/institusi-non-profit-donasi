import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { PendaftaranClient } from "./pendaftaran-client";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getCurrentDictionary();
  return generatePageSeo({
    title: "Pendaftaran Online",
    description:
      "Formulir pendaftaran resmi Relawan Pengajar, Penerima Beasiswa Yatim/Dhuafa, dan Mitra Desa dengan bukti nomor registrasi otomatis.",
    locale,
    pathname: "/pendaftaran",
  });
}

export default function PendaftaranPage() {
  return (
    <main className="flex-1">
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            Layanan Pendaftaran Daring
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Daftar Relawan, Beasiswa & Mitra Desa
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Lengkapi formulir sesuai jalur pilihan Anda. Sistem akan menerbitkan
            kode registrasi resmi secara otomatis dan menyimpannya di perangkat
            Anda.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <PendaftaranClient />
      </div>
    </main>
  );
}
