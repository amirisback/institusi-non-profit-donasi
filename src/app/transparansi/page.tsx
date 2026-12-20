import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import transparencyData from "@/data/transparency.json";
import type { TransparencyReport } from "@/lib/nonprofit";
import { TransparansiClient } from "./transparansi-client";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getCurrentDictionary();
  return generatePageSeo({
    title: "Laporan Transparansi Dana",
    description:
      "Dashboard laporan keuangan kuartalan, alokasi pos program, tabel mutasi audit independen, dan unduhan PDF Yayasan Cahaya Ilmu Nusantara.",
    locale,
    pathname: "/transparansi",
  });
}

export default function TransparansiPage() {
  const report = transparencyData as TransparencyReport;

  return (
    <main className="flex-1">
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            Akuntabilitas Publik
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Laporan Transparansi Dana
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Ringkasan terbuka penerimaan, penyaluran per pos program, saldo
            amanah, serta catatan mutasi audit independen setiap kuartal.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <TransparansiClient report={report} />
      </div>
    </main>
  );
}
