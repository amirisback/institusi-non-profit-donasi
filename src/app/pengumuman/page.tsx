import type { Metadata } from "next";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import announcementsData from "@/data/announcements.json";
import type { AnnouncementItem } from "@/lib/nonprofit";
import { PengumumanClient } from "./pengumuman-client";

export async function generateMetadata(): Promise<Metadata> {
  const { locale } = await getCurrentDictionary();
  return generatePageSeo({
    title: "Pengumuman Resmi & Agenda",
    description:
      "Papan informasi resmi jadwal beasiswa, edaran keuangan, laporan penyaluran, dan agenda kegiatan Yayasan Cahaya Ilmu Nusantara.",
    locale,
    pathname: "/pengumuman",
  });
}

export default function PengumumanPage() {
  const announcements = announcementsData as AnnouncementItem[];

  return (
    <main className="flex-1">
      <section className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
          <p className="text-xs font-bold tracking-widest text-primary uppercase">
            Papan Informasi Resmi
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Pengumuman & Agenda Yayasan
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Edaran resmi untuk orang tua/wali, donatur, relawan, dan masyarakat
            umum. Pastikan selalu merujuk pada nomor surat resmi di portal ini.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <PengumumanClient announcements={announcements} />
      </div>
    </main>
  );
}
