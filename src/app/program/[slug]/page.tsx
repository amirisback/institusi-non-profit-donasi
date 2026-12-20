import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import programsData from "@/data/programs.json";
import {
  formatDateId,
  formatRupiah,
  type DonationProgram,
} from "@/lib/nonprofit";
import { ProgramProgressPanel } from "./program-progress-panel";
import { CalendarIcon, MapPinIcon } from "@/app/_components/icons";

const programs = programsData as DonationProgram[];

export function generateStaticParams(): Array<{ slug: string }> {
  return programs.map((program) => ({ slug: program.slug }));
}

interface ProgramDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProgramDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const { locale } = await getCurrentDictionary();
  const program = programs.find((item) => item.slug === slug);

  if (!program) {
    return generatePageSeo({
      title: "Program Tidak Ditemukan",
      description: "Kampanye donasi yang dicari tidak tersedia.",
      locale,
      pathname: `/program/${slug}`,
      noIndex: true,
    });
  }

  return generatePageSeo({
    title: program.title,
    description: program.summary,
    locale,
    pathname: `/program/${program.slug}`,
    images: [program.image],
  });
}

export default async function ProgramDetailPage({
  params,
}: ProgramDetailPageProps) {
  const { slug } = await params;
  const program = programs.find((item) => item.slug === slug);

  if (!program) {
    notFound();
  }

  const totalBudget = program.budgetItems.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  return (
    <main className="flex-1">
      <div className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-muted-foreground"
          >
            <Link href="/" className="hover:text-primary">
              Beranda
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/donasi" className="hover:text-primary">
              Donasi
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate font-semibold text-foreground">
              {program.category}
            </span>
          </nav>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-14">
        <article className="space-y-8 lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                {program.category}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground">
                <MapPinIcon className="h-3.5 w-3.5 text-primary" />
                {program.location}
              </span>
            </div>

            <h1 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl">
              {program.title}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              {program.summary}
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-border bg-muted shadow-xs">
            <Image
              src={program.image}
              alt={program.title}
              width={640}
              height={400}
              preload
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          {/* Story */}
          <section className="space-y-4">
            <h2 className="text-xl font-extrabold text-foreground">
              Latar Belakang & Cerita Penerima Manfaat
            </h2>
            <div className="space-y-4 text-sm leading-relaxed text-foreground sm:text-base">
              {program.story.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </section>

          {/* Budget Breakdown */}
          <section className="rounded-3xl border border-border bg-card p-6">
            <h2 className="text-lg font-extrabold text-foreground">
              Rincian Kebutuhan Anggaran (RAB)
            </h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[420px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs font-bold tracking-wide text-muted-foreground uppercase">
                    <th className="py-2.5 pr-4">Komponen Biaya</th>
                    <th className="py-2.5 pr-4 text-right">Porsi</th>
                    <th className="py-2.5 text-right">Anggaran</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/70">
                  {program.budgetItems.map((item) => {
                    const share =
                      totalBudget > 0
                        ? Math.round((item.amount / totalBudget) * 100)
                        : 0;
                    return (
                      <tr key={item.label}>
                        <td className="py-3 pr-4 font-medium text-foreground">
                          {item.label}
                        </td>
                        <td className="tabular-nums py-3 pr-4 text-right text-muted-foreground">
                          {share}%
                        </td>
                        <td className="tabular-nums py-3 text-right font-semibold text-foreground">
                          {formatRupiah(item.amount)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-t-2 border-border font-extrabold">
                    <td className="pt-3 pr-4 text-foreground">Total Target</td>
                    <td className="tabular-nums pt-3 pr-4 text-right text-foreground">
                      100%
                    </td>
                    <td className="tabular-nums pt-3 text-right text-primary">
                      {formatRupiah(totalBudget)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>

          {/* Distribution Updates */}
          <section className="space-y-4">
            <h2 className="text-xl font-extrabold text-foreground">
              Kabar Penyaluran & Verifikasi
            </h2>
            <ol className="space-y-4">
              {program.updates.map((update) => (
                <li
                  key={update.id}
                  className="rounded-2xl border border-border bg-card p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <CalendarIcon className="h-3.5 w-3.5 text-primary" />
                      {formatDateId(update.date)}
                    </span>
                    <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-primary">
                      {update.status}
                    </span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-foreground">
                    {update.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {update.description}
                  </p>
                  {update.amountDisbursed > 0 && (
                    <p className="tabular-nums mt-3 inline-block rounded-lg bg-accent-soft px-3 py-1 text-xs font-bold text-accent-soft-foreground">
                      Dana tersalurkan: {formatRupiah(update.amountDisbursed)}
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </section>
        </article>

        <aside className="lg:col-span-5">
          <ProgramProgressPanel program={program} />
        </aside>
      </div>
    </main>
  );
}
