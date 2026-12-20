"use client";

import Link from "next/link";
import {
  calculateDonationProgress,
  formatDateId,
  formatRupiah,
  type DonationProgram,
} from "@/lib/nonprofit";
import { useStoredDonations } from "@/lib/storage";
import { DonationProgress } from "@/app/_components/donation-progress";
import {
  HeartHandIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@/app/_components/icons";

interface ProgramProgressPanelProps {
  program: DonationProgram;
}

export function ProgramProgressPanel({ program }: ProgramProgressPanelProps) {
  const allDonations = useStoredDonations();
  const programDonations = allDonations.filter(
    (item) => item.programSlug === program.slug
  );
  const progress = calculateDonationProgress(
    program.collectedAmount,
    programDonations,
    program.targetAmount,
    program.baseDonorCount
  );

  return (
    <div className="rounded-3xl border border-border bg-card p-6 shadow-xs lg:sticky lg:top-24">
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
          {program.status}
        </span>
        <span className="text-xs font-semibold text-accent">
          {progress.isFunded
            ? "Target Tercapai"
            : `${program.daysLeft} hari tersisa`}
        </span>
      </div>

      <p className="mt-5 text-xs font-semibold text-muted-foreground">
        Dana Terkumpul
      </p>
      <p className="tabular-nums mt-1 text-3xl font-extrabold text-primary">
        {formatRupiah(progress.totalCollected)}
      </p>
      <p className="tabular-nums mt-1 text-xs text-muted-foreground">
        dari target {formatRupiah(program.targetAmount)}
      </p>

      <div className="mt-4">
        <DonationProgress
          percentage={progress.clampedPercentage}
          label={`Progres ${program.title}: ${progress.clampedPercentage}%`}
        />
        <div className="mt-2 flex items-center justify-between text-xs font-semibold">
          <span className="tabular-nums text-foreground">
            {progress.percentage}% tercapai
          </span>
          <span className="tabular-nums text-muted-foreground">
            Kekurangan {formatRupiah(progress.remaining)}
          </span>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 border-y border-border py-4 text-center">
        <div>
          <p className="tabular-nums text-xl font-extrabold text-foreground">
            {progress.donorCount.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-muted-foreground">Total Donatur</p>
        </div>
        <div>
          <p className="tabular-nums inline-flex items-center justify-center gap-1 text-xl font-extrabold text-foreground">
            <UsersIcon className="h-4 w-4 text-primary" />
            {program.beneficiariesCount.toLocaleString("id-ID")}
          </p>
          <p className="text-xs text-muted-foreground">Penerima Manfaat</p>
        </div>
      </div>

      <Link
        href={`/donasi?program=${program.slug}`}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 text-base font-bold text-primary-foreground shadow-sm transition-opacity hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        <HeartHandIcon className="h-5 w-5" />
        <span>Donasi untuk Program Ini</span>
      </Link>

      <div className="mt-4 flex items-start gap-2 rounded-xl bg-secondary/70 p-3 text-xs leading-relaxed text-secondary-foreground">
        <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span>
          Penyaluran diawasi Dewan Pengawas dan dilaporkan berkala pada halaman{" "}
          <Link href="/transparansi" className="font-bold underline">
            Transparansi
          </Link>
          .
        </span>
      </div>

      {/* Real-time Donor Messages */}
      <div className="mt-6">
        <h2 className="text-sm font-extrabold text-foreground">
          Doa & Dukungan Donatur
        </h2>
        <ul className="mt-3 space-y-2.5">
          {programDonations.slice(0, 5).map((donor) => (
            <li
              key={donor.id}
              className="rounded-xl border border-primary/25 bg-secondary/50 p-3 text-xs"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-bold text-foreground">
                  {donor.displayName}
                </span>
                <span className="tabular-nums font-bold text-primary">
                  {formatRupiah(donor.amount)}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                Baru saja tercatat ·{" "}
                {donor.frequency === "rutin" ? "Rutin" : "Satu Kali"}
              </p>
              {donor.message && (
                <p className="mt-1 italic text-foreground/85">
                  “{donor.message}”
                </p>
              )}
            </li>
          ))}
          {program.recentDonors.map((donor) => (
            <li
              key={donor.id}
              className="rounded-xl border border-border bg-muted/40 p-3 text-xs"
            >
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-bold text-foreground">{donor.name}</span>
                <span className="tabular-nums font-bold text-primary">
                  {formatRupiah(donor.amount)}
                </span>
              </div>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {formatDateId(donor.date)}
              </p>
              {donor.message && (
                <p className="mt-1 italic text-muted-foreground">
                  “{donor.message}”
                </p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
