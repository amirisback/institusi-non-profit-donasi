"use client";

import { useState } from "react";
import { formatDateId, type AnnouncementItem } from "@/lib/nonprofit";
import { CalendarIcon, ChevronDownIcon, PinIcon } from "./icons";

interface AnnouncementCardProps {
  item: AnnouncementItem;
  defaultOpen?: boolean;
  compact?: boolean;
}

const CATEGORY_STYLE_MAP: Record<string, string> = {
  Pendaftaran: "bg-primary/10 text-primary border-primary/20",
  Laporan: "bg-secondary text-secondary-foreground border-border",
  Edaran: "bg-accent-soft text-accent-soft-foreground border-accent/25",
  Agenda: "bg-muted text-foreground border-border",
};

export function AnnouncementCard({
  item,
  defaultOpen = false,
  compact = false,
}: AnnouncementCardProps) {
  const [expanded, setExpanded] = useState(defaultOpen);
  const badgeClass =
    CATEGORY_STYLE_MAP[item.category] ??
    "bg-secondary text-secondary-foreground border-border";

  return (
    <article
      className={`rounded-2xl border bg-card transition-colors ${
        item.pinned
          ? "border-accent/45 shadow-xs"
          : "border-border hover:border-primary/35"
      } ${compact ? "p-5" : "p-6"}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        {item.pinned && (
          <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-foreground">
            <PinIcon className="h-3 w-3" />
            Penting
          </span>
        )}
        <span
          className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}
        >
          {item.category}
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <CalendarIcon className="h-3.5 w-3.5" />
          {formatDateId(item.date)}
        </span>
        {!compact && (
          <span className="ml-auto font-mono text-xs text-muted-foreground">
            {item.code}
          </span>
        )}
      </div>

      <h3 className="mt-3 text-base font-bold leading-snug text-card-foreground sm:text-lg">
        {item.title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
        {item.summary}
      </p>

      {!compact && (
        <div className="mt-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-primary transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:underline"
          >
            <span>
              {expanded ? "Sembunyikan isi edaran" : "Baca pengumuman lengkap"}
            </span>
            <ChevronDownIcon
              className={`h-4 w-4 transition-transform duration-200 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>

          {expanded && (
            <div className="mt-4 space-y-3 rounded-xl border border-border/80 bg-muted/45 p-4 text-sm leading-relaxed text-foreground">
              {item.content.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
              <p className="border-t border-border/70 pt-2.5 text-xs font-medium text-muted-foreground">
                Diterbitkan oleh: {item.author} · Nomor Dokumen: {item.code}
              </p>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
