import Link from "next/link";
import { FOUNDATION_PROFILE, LEGAL_DOCUMENTS } from "@/data/foundation";
import {
  BrandMarkIcon,
  MailIcon,
  MapPinIcon,
  PhoneIcon,
  ShieldCheckIcon,
} from "./icons";

interface SiteFooterProps {
  appName: string;
  tagline: string;
  copyright: string;
  navLabels: {
    home: string;
    profile: string;
    donate: string;
    transparency: string;
    announcements: string;
    registration: string;
  };
  sectionLabels: {
    navigation: string;
    legality: string;
    secretariat: string;
    auditNote: string;
  };
}

export function SiteFooter({
  appName,
  tagline,
  copyright,
  navLabels,
  sectionLabels,
}: SiteFooterProps) {
  const skDoc = LEGAL_DOCUMENTS.find((doc) => doc.id === "kemenkumham");
  const dinsosDoc = LEGAL_DOCUMENTS.find((doc) => doc.id === "dinsos");
  const npwpDoc = LEGAL_DOCUMENTS.find((doc) => doc.id === "npwp");

  return (
    <footer className="mt-auto border-t border-border bg-card text-card-foreground">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <BrandMarkIcon className="h-9 w-9 shrink-0" />
              <span className="text-base font-extrabold leading-tight text-foreground">
                {appName}
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {tagline}
            </p>
            <div className="inline-flex items-start gap-2 rounded-xl border border-primary/20 bg-secondary px-3 py-2 text-xs font-medium text-secondary-foreground">
              <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>{sectionLabels.auditNote}</span>
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
              {sectionLabels.navigation}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {navLabels.home}
                </Link>
              </li>
              <li>
                <Link
                  href="/profil"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {navLabels.profile}
                </Link>
              </li>
              <li>
                <Link
                  href="/donasi"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {navLabels.donate}
                </Link>
              </li>
              <li>
                <Link
                  href="/transparansi"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {navLabels.transparency}
                </Link>
              </li>
              <li>
                <Link
                  href="/pengumuman"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {navLabels.announcements}
                </Link>
              </li>
              <li>
                <Link
                  href="/pendaftaran"
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {navLabels.registration}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
              {sectionLabels.legality}
            </h2>
            <dl className="mt-4 space-y-3 text-xs leading-relaxed">
              {skDoc && (
                <div>
                  <dt className="font-semibold text-foreground">
                    {skDoc.title}
                  </dt>
                  <dd className="font-mono text-muted-foreground">
                    {skDoc.number}
                  </dd>
                </div>
              )}
              {dinsosDoc && (
                <div>
                  <dt className="font-semibold text-foreground">
                    {dinsosDoc.title}
                  </dt>
                  <dd className="font-mono text-muted-foreground">
                    {dinsosDoc.number}
                  </dd>
                </div>
              )}
              {npwpDoc && (
                <div>
                  <dt className="font-semibold text-foreground">
                    {npwpDoc.title}
                  </dt>
                  <dd className="font-mono text-muted-foreground">
                    {npwpDoc.number}
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div>
            <h2 className="text-sm font-bold tracking-wide text-foreground uppercase">
              {sectionLabels.secretariat}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="text-xs leading-relaxed">
                  {FOUNDATION_PROFILE.secretariat.address}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <PhoneIcon className="h-4 w-4 shrink-0 text-primary" />
                <span className="tabular-nums text-xs">
                  {FOUNDATION_PROFILE.secretariat.phone} / WA{" "}
                  {FOUNDATION_PROFILE.secretariat.whatsapp}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <MailIcon className="h-4 w-4 shrink-0 text-primary" />
                <a
                  href={`mailto:${FOUNDATION_PROFILE.secretariat.email}`}
                  className="text-xs transition-colors hover:text-primary"
                >
                  {FOUNDATION_PROFILE.secretariat.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>{copyright}</p>
          <p>
            Laporan keuangan dan data transaksi di portal ini bersifat simulasi
            edukasi / demonstrasi sistem.
          </p>
        </div>
      </div>
    </footer>
  );
}
