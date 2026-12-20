import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import programsData from "@/data/programs.json";
import type { DonationProgram } from "@/lib/nonprofit";
import { DonasiClient } from "./donasi-client";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getCurrentDictionary();
  return generatePageSeo({
    title: "Program & Donasi",
    description:
      "Salurkan donasi pendidikan, beasiswa yatim/dhuafa, dan perpustakaan desa dengan pilihan Hamba Allah, QRIS, serta rekening resmi Yayasan Cahaya Ilmu Nusantara.",
    locale,
    pathname: "/donasi",
  });
}

interface DonasiPageProps {
  searchParams: Promise<{ program?: string }>;
}

export default async function DonasiPage({ searchParams }: DonasiPageProps) {
  const params = await searchParams;
  const programs = programsData as DonationProgram[];

  return (
    <main className="flex-1">
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            Kanal Donasi Resmi
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Program & Donasi Amanah
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Pilih program kebaikan, tentukan nominal cepat atau bebas, dan
            aktifkan opsi Hamba Allah bila ingin berdonasi secara anonim.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <DonasiClient programs={programs} initialProgramSlug={params.program} />
      </div>
    </main>
  );
}
