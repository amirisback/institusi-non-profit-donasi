"use client";

import { useState } from "react";
import { sortAnnouncements, type AnnouncementItem } from "@/lib/nonprofit";
import { AnnouncementCard } from "@/app/_components/announcement-card";
import { SearchIcon } from "@/app/_components/icons";

interface PengumumanClientProps {
  announcements: AnnouncementItem[];
}

const CATEGORIES = ["Semua", "Pendaftaran", "Laporan", "Edaran", "Agenda"];

export function PengumumanClient({ announcements }: PengumumanClientProps) {
  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();
  const sorted = sortAnnouncements(announcements);

  const filtered = sorted.filter((item) => {
    const matchCategory =
      categoryFilter === "Semua" || item.category === categoryFilter;
    const matchQuery =
      normalizedQuery.length === 0 ||
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.summary.toLowerCase().includes(normalizedQuery) ||
      item.code.toLowerCase().includes(normalizedQuery);
    return matchCategory && matchQuery;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-4 sm:p-5 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:max-w-sm">
          <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <label htmlFor="announcement-search" className="sr-only">
            Cari pengumuman resmi
          </label>
          <input
            id="announcement-search"
            type="search"
            placeholder="Cari judul, kata kunci, atau nomor surat..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-h-11 w-full rounded-xl border border-input bg-background pl-10 pr-4 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter kategori pengumuman"
        >
          {CATEGORIES.map((category) => {
            const active = categoryFilter === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setCategoryFilter(category)}
                aria-pressed={active}
                className={`min-h-9 rounded-full border px-3.5 text-xs font-semibold transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-xs font-medium text-muted-foreground">
        Menampilkan{" "}
        <strong className="text-foreground">{filtered.length}</strong>{" "}
        pengumuman resmi (edaran penting disematkan di paling atas).
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-card p-10 text-center">
          <p className="text-base font-bold text-foreground">
            Pengumuman tidak ditemukan
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Coba ubah kata kunci pencarian atau pilih kategori “Semua”.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item, idx) => (
            <AnnouncementCard
              key={item.id}
              item={item}
              defaultOpen={
                idx === 0 && item.pinned && normalizedQuery.length === 0
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}
