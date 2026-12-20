"use client";

import Image from "next/image";
import Link from "next/link";
import {
  calculateDonationProgress,
  formatRupiah,
  type DonationProgram,
} from "@/lib/nonprofit";
import { useStoredDonations } from "@/lib/storage";
import { DonationProgress } from "./donation-progress";
import { ArrowRightIcon, MapPinIcon, UsersIcon } from "./icons";

interface CampaignCardProps {
  program: DonationProgram;
  showSecondaryLink?: boolean;
}

export function CampaignCard({
  program,
  showSecondaryLink = true,
}: CampaignCardProps) {
  const allDonations = useStoredDonations();
  const programDonations = allDonations.filter(
    (entry) => entry.programSlug === program.slug
  );
  const progress = calculateDonationProgress(
    program.collectedAmount,
    programDonations,
    program.targetAmount,
    program.baseDonorCount
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
      <Link
        href={`/program/${program.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <Image
          src={program.image}
          alt={program.title}
          width={640}
          height={400}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-background/92 px-3 py-1 text-xs font-semibold text-primary shadow-xs backdrop-blur-xs">
          {program.category}
        </span>
        {progress.isFunded ? (
          <span className="absolute right-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
            Target Tercapai
          </span>
        ) : (
          <span className="absolute right-3 top-3 rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-soft-foreground">
            {program.daysLeft} hari lagi
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
          <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-primary" />
          <span className="truncate">{program.location}</span>
        </div>

        <h3 className="mt-2 line-clamp-2 text-lg font-bold leading-snug text-card-foreground">
          <Link
            href={`/program/${program.slug}`}
            className="transition-colors hover:text-primary focus-visible:outline-none focus-visible:underline"
          >
            {program.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {program.summary}
        </p>

        <div className="mt-auto pt-5">
          <DonationProgress
            percentage={progress.clampedPercentage}
            label={`Progres pendanaan ${program.title}: ${progress.clampedPercentage}%`}
            compact
          />

          <div className="mt-3 flex items-baseline justify-between gap-2">
            <div>
              <p className="text-xs text-muted-foreground">Terkumpul</p>
              <p className="tabular-nums text-sm font-bold text-primary sm:text-base">
                {formatRupiah(progress.totalCollected)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">
                Target {formatRupiah(program.targetAmount)}
              </p>
              <p className="tabular-nums text-sm font-bold text-foreground">
                {progress.percentage}%
              </p>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-border/80 pt-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1 tabular-nums">
              <UsersIcon className="h-3.5 w-3.5 text-primary" />
              {program.beneficiariesCount.toLocaleString("id-ID")} penerima
            </span>
            <span className="tabular-nums">
              {progress.donorCount.toLocaleString("id-ID")} donatur
            </span>
          </div>

          <div className="mt-4 flex gap-2">
            <Link
              href={`/donasi?program=${program.slug}`}
              className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"
            >
              Donasi
            </Link>
            {showSecondaryLink && (
              <Link
                href={`/program/${program.slug}`}
                className="inline-flex min-h-11 items-center justify-center gap-1 rounded-xl border border-border bg-secondary px-3.5 text-sm font-semibold text-secondary-foreground transition-colors hover:border-primary/40 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>Detail</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
