import Image from "next/image";
import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateWebsiteJsonLd } from "@/lib/seo";
import { FOUNDATION_PROFILE, IMPACT_METRICS } from "@/data/foundation";
import programsData from "@/data/programs.json";
import transparencyData from "@/data/transparency.json";
import announcementsData from "@/data/announcements.json";
import {
  aggregateTransparencySummary,
  formatRupiah,
  sortAnnouncements,
  type AnnouncementItem,
  type DonationProgram,
  type TransparencyReport,
} from "@/lib/nonprofit";
import { CampaignCard } from "./_components/campaign-card";
import { AnnouncementCard } from "./_components/announcement-card";
import { AllocationDonutChart } from "./_components/transparency-chart";
import {
  ArrowRightIcon,
  FileTextIcon,
  HeartHandIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "./_components/icons";

export default async function Home() {
  const { locale, dict } = await getCurrentDictionary();
  const websiteJsonLd = generateWebsiteJsonLd(locale);

  const programs = programsData as DonationProgram[];
  const featuredPrograms = programs.filter((p) => p.featured).slice(0, 3);
  const transparency = transparencyData as TransparencyReport;
  const annualSummary = aggregateTransparencySummary(
    transparency.periods,
    "all"
  );
  const latestAnnouncements = sortAnnouncements(
    announcementsData as AnnouncementItem[]
  ).slice(0, 3);

  return (
    <main className="flex-1">
      {/* JSON-LD Structured Data — WebSite */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd),
        }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-card">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-secondary px-3.5 py-1.5 text-xs font-semibold text-primary">
              <ShieldCheckIcon className="h-4 w-4 shrink-0" />
              <span>{dict.home.legalBadge}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem]">
              {dict.home.subtitle}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {dict.home.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="/donasi"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-semibold text-primary-foreground shadow-sm transition-opacity hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <HeartHandIcon className="h-5 w-5" />
                <span>{dict.home.deployNow}</span>
              </Link>
              <Link
                href="/pendaftaran"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-background px-6 text-base font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-secondary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <UsersIcon className="h-5 w-5" />
                <span>{dict.home.documentation}</span>
              </Link>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-muted-foreground">
              <span>SK Kemenkumham AHU-0018427.AH.01.04</span>
              <span aria-hidden="true" className="hidden sm:inline">
                •
              </span>
              <Link
                href="/profil#legalitas"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                Verifikasi Legalitas Resmi
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border border-border bg-muted shadow-sm">
              <Image
                src="/images/hero-community.webp"
                alt="Ilustrasi gerakan pendidikan dan perpustakaan desa Yayasan Cahaya Ilmu Nusantara"
                width={800}
                height={600}
                preload
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Impact Summary */}
      <section
        aria-labelledby="impact-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
      >
        <div className="max-w-2xl">
          <h2
            id="impact-heading"
            className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
          >
            {dict.home.impactTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
            {dict.home.impactSubtitle}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {IMPACT_METRICS.map((metric) => (
            <div
              key={metric.id}
              className="rounded-2xl border border-border bg-card p-6 shadow-xs"
            >
              <p className="text-sm font-semibold text-muted-foreground">
                {metric.label}
              </p>
              <p className="tabular-nums mt-2 text-3xl font-extrabold tracking-tight text-primary">
                {metric.value}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                {metric.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Campaigns */}
      <section
        aria-labelledby="featured-heading"
        className="border-y border-border bg-muted/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2
                id="featured-heading"
                className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
              >
                {dict.home.featuredTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {dict.home.featuredSubtitle}
              </p>
            </div>
            <Link
              href="/donasi"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
            >
              <span>{dict.home.viewAllPrograms}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredPrograms.map((program) => (
              <CampaignCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Transparency Snapshot */}
      <section
        aria-labelledby="transparency-heading"
        className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                <FileTextIcon className="h-3.5 w-3.5" />
                {transparency.auditStatus} · {transparency.auditor}
              </span>
              <h2
                id="transparency-heading"
                className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
              >
                {dict.home.transparencyTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {dict.home.transparencySubtitle}
              </p>
            </div>
            <Link
              href="/transparansi"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-primary/30 bg-secondary px-5 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              <span>{dict.home.viewTransparency}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              <div className="rounded-2xl border border-border/80 bg-muted/45 p-4">
                <p className="text-xs font-semibold text-muted-foreground">
                  Penerimaan Tahun {transparency.auditYear}
                </p>
                <p className="tabular-nums mt-1 text-xl font-extrabold text-foreground">
                  {formatRupiah(annualSummary.totalIncome)}
                </p>
              </div>
              <div className="rounded-2xl border border-border/80 bg-muted/45 p-4">
                <p className="text-xs font-semibold text-muted-foreground">
                  Total Penyaluran
                </p>
                <p className="tabular-nums mt-1 text-xl font-extrabold text-primary">
                  {formatRupiah(annualSummary.totalExpense)}
                </p>
              </div>
              <div className="rounded-2xl border border-accent/30 bg-accent-soft/65 p-4">
                <p className="text-xs font-semibold text-accent-soft-foreground">
                  Saldo Amanah Akhir Tahun
                </p>
                <p className="tabular-nums mt-1 text-xl font-extrabold text-accent-soft-foreground">
                  {formatRupiah(annualSummary.closingBalance)}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <AllocationDonutChart
                allocations={annualSummary.allocations}
                totalExpense={annualSummary.totalExpense}
                programRatio={annualSummary.programRatio}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Official Announcements */}
      <section
        aria-labelledby="announcements-heading"
        className="border-t border-border bg-muted/40"
      >
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2
                id="announcements-heading"
                className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
              >
                {dict.home.announcementsTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {dict.home.announcementsSubtitle}
              </p>
            </div>
            <Link
              href="/pengumuman"
              className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-primary transition-opacity hover:opacity-80"
            >
              <span>{dict.home.viewAllAnnouncements}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {latestAnnouncements.map((item) => (
              <AnnouncementCard key={item.id} item={item} compact />
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA Banner */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground shadow-sm sm:px-10 lg:px-16">
          <p className="text-xs font-bold tracking-widest uppercase opacity-90">
            {FOUNDATION_PROFILE.name}
          </p>
          <h2 className="mx-auto mt-3 max-w-2xl text-2xl font-extrabold tracking-tight sm:text-3xl">
            {dict.home.ctaTitle}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed opacity-90 sm:text-base">
            {dict.home.ctaSubtitle}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              href="/donasi"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 text-base font-bold text-slate-950 transition-colors hover:bg-amber-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <HeartHandIcon className="h-5 w-5" />
              <span>Salurkan Donasi Sekarang</span>
            </Link>
            <Link
              href="/pendaftaran"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-primary-foreground/35 bg-primary-foreground/10 px-6 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <UsersIcon className="h-5 w-5" />
              <span>Daftar Relawan / Beasiswa</span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
