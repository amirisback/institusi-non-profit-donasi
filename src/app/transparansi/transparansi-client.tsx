"use client";

import { useState } from "react";
import {
  aggregateTransparencySummary,
  buildMinimalPdfBlob,
  formatDateId,
  formatRupiah,
  type TransparencyReport,
} from "@/lib/nonprofit";
import {
  AllocationDonutChart,
  CashflowBarChart,
} from "@/app/_components/transparency-chart";
import { DownloadIcon, ShieldCheckIcon } from "@/app/_components/icons";

interface TransparansiClientProps {
  report: TransparencyReport;
}

export function TransparansiClient({ report }: TransparansiClientProps) {
  const [selectedPeriodId, setSelectedPeriodId] = useState("all");
  const [txTypeFilter, setTxTypeFilter] = useState<
    "all" | "penerimaan" | "penyaluran"
  >("all");
  const [downloadMessage, setDownloadMessage] = useState("");

  const summary = aggregateTransparencySummary(
    report.periods,
    selectedPeriodId
  );

  const filteredTransactions = report.transactions.filter((tx) => {
    const matchPeriod =
      selectedPeriodId === "all" || tx.periodId === selectedPeriodId;
    const matchType = txTypeFilter === "all" || tx.type === txTypeFilter;
    return matchPeriod && matchType;
  });

  function handleDownloadPdf(): void {
    const lines: string[] = [
      `Lembaga : Yayasan Cahaya Ilmu Nusantara`,
      `Periode : ${summary.periodLabel}`,
      `Status Audit : ${report.auditStatus} (${report.auditor})`,
      `Diperbarui : ${report.lastUpdated}`,
      `------------------------------------------------------------`,
      `Saldo Awal Periode : ${formatRupiah(summary.openingBalance)}`,
      `Total Penerimaan   : ${formatRupiah(summary.totalIncome)}`,
      `Total Penyaluran   : ${formatRupiah(summary.totalExpense)}`,
      `Saldo Amanah Akhir : ${formatRupiah(summary.closingBalance)}`,
      `Rasio Program      : ${summary.programRatio}%`,
      `Rasio Operasional  : ${summary.operationalRatio}%`,
      `------------------------------------------------------------`,
      `RINCIAN ALOKASI PENYALURAN:`,
      ...summary.allocations.map(
        (item) =>
          `- ${item.category}: ${formatRupiah(item.amount)} (${item.percentage}%)`
      ),
      `------------------------------------------------------------`,
      `RINGKASAN MUTASI (${filteredTransactions.length} baris):`,
      ...filteredTransactions
        .slice(0, 12)
        .map(
          (tx) =>
            `${tx.date} | ${tx.reference} | ${tx.type.toUpperCase()} | ${formatRupiah(tx.amount)}`
        ),
      ``,
      `Catatan: Dokumen ini adalah laporan simulasi demonstrasi sistem.`,
    ];

    const blob = buildMinimalPdfBlob(
      "Laporan Transparansi Keuangan - YCIL Nusantara",
      lines
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `laporan-transparansi-ycin-${selectedPeriodId}.pdf`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    setDownloadMessage(
      `Berhasil mengunduh laporan PDF simulasi untuk ${summary.periodLabel}.`
    );
    window.setTimeout(() => setDownloadMessage(""), 4000);
  }

  const periodTabs = [
    { id: "all", label: `Semua (${report.auditYear})` },
    ...report.periods.map((period) => ({
      id: period.id,
      label: period.shortLabel,
    })),
  ];

  return (
    <div className="space-y-10">
      {/* Period Controls & PDF Export */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:p-5">
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter periode laporan"
        >
          {periodTabs.map((tab) => {
            const active = selectedPeriodId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedPeriodId(tab.id)}
                aria-pressed={active}
                className={`min-h-10 rounded-xl border px-3.5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={handleDownloadPdf}
          className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-accent px-4 text-sm font-bold text-accent-foreground transition-opacity hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <DownloadIcon className="h-4 w-4" />
          <span>Unduh Laporan PDF</span>
        </button>
      </section>

      {downloadMessage && (
        <p
          role="status"
          aria-live="polite"
          className="rounded-xl border border-primary/30 bg-secondary px-4 py-3 text-sm font-semibold text-primary"
        >
          {downloadMessage}
        </p>
      )}

      {/* KPI Summary Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs font-semibold text-muted-foreground">
            Saldo Awal Periode
          </p>
          <p className="tabular-nums mt-2 text-2xl font-extrabold text-foreground">
            {formatRupiah(summary.openingBalance)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {summary.periodLabel}
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs font-semibold text-muted-foreground">
            Total Penerimaan Dana
          </p>
          <p className="tabular-nums mt-2 text-2xl font-extrabold text-primary">
            {formatRupiah(summary.totalIncome)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Donasi publik, QRIS & mitra
          </p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5">
          <p className="text-xs font-semibold text-muted-foreground">
            Total Penyaluran
          </p>
          <p className="tabular-nums mt-2 text-2xl font-extrabold text-accent">
            {formatRupiah(summary.totalExpense)}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {summary.programRatio}% langsung ke program
          </p>
        </div>

        <div className="rounded-2xl border border-primary/25 bg-secondary/75 p-5">
          <p className="text-xs font-semibold text-secondary-foreground">
            Saldo Amanah Tersisa
          </p>
          <p className="tabular-nums mt-2 text-2xl font-extrabold text-primary">
            {formatRupiah(summary.closingBalance)}
          </p>
          <p className="mt-1 text-xs text-secondary-foreground/85">
            Rasio operasional {summary.operationalRatio}% (&lt;10%)
          </p>
        </div>
      </section>

      {/* Charts Grid */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-3xl border border-border bg-card p-6 lg:col-span-7">
          <h2 className="text-lg font-extrabold text-foreground">
            Alokasi Penyaluran Dana ({summary.periodLabel})
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Komitmen menjaga biaya operasional tetap ramping di bawah 10% dari
            total penyaluran.
          </p>
          <div className="mt-6">
            <AllocationDonutChart
              allocations={summary.allocations}
              totalExpense={summary.totalExpense}
              programRatio={summary.programRatio}
            />
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 lg:col-span-5">
          <h2 className="text-lg font-extrabold text-foreground">
            Penerimaan vs Penyaluran
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Perbandingan arus kas masuk dan keluar sepanjang tahun buku{" "}
            {report.auditYear}.
          </p>
          <div className="mt-6">
            <CashflowBarChart periods={report.periods} />
          </div>
        </div>
      </section>

      {/* Audit Ledger Table */}
      <section className="rounded-3xl border border-border bg-card p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-border pb-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-extrabold text-foreground">
              Tabel Mutasi & Audit Ringkas
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Audit independen oleh {report.auditor} · Status:{" "}
              {report.auditStatus} · Diperbarui{" "}
              {formatDateId(report.lastUpdated)}
            </p>
          </div>
          <div className="flex gap-2">
            {(
              [
                { id: "all", label: "Semua" },
                { id: "penerimaan", label: "Masuk" },
                { id: "penyaluran", label: "Keluar" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setTxTypeFilter(opt.id)}
                aria-pressed={txTypeFilter === opt.id}
                className={`min-h-9 rounded-full border px-3 text-xs font-semibold transition-colors ${
                  txTypeFilter === opt.id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-muted-foreground hover:text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border text-xs font-bold tracking-wide text-muted-foreground uppercase">
                <th className="py-3 pr-4">Tanggal</th>
                <th className="py-3 pr-4">No. Bukti</th>
                <th className="py-3 pr-4">Uraian Transaksi</th>
                <th className="py-3 pr-4">Pos Kategori</th>
                <th className="py-3 pr-4">Jenis</th>
                <th className="py-3 text-right">Nominal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-8 text-center text-sm text-muted-foreground"
                  >
                    Tidak ada catatan mutasi pada filter ini.
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-muted/35">
                    <td className="whitespace-nowrap py-3 pr-4 text-xs text-muted-foreground">
                      {formatDateId(tx.date)}
                    </td>
                    <td className="whitespace-nowrap py-3 pr-4 font-mono text-xs font-semibold text-foreground">
                      {tx.reference}
                    </td>
                    <td className="py-3 pr-4 font-medium text-foreground">
                      {tx.description}
                    </td>
                    <td className="whitespace-nowrap py-3 pr-4 text-xs text-muted-foreground">
                      {tx.category}
                    </td>
                    <td className="whitespace-nowrap py-3 pr-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          tx.type === "penerimaan"
                            ? "bg-secondary text-primary"
                            : "bg-accent-soft text-accent-soft-foreground"
                        }`}
                      >
                        {tx.type === "penerimaan" ? "Penerimaan" : "Penyaluran"}
                      </span>
                    </td>
                    <td
                      className={`tabular-nums whitespace-nowrap py-3 text-right font-bold ${
                        tx.type === "penerimaan"
                          ? "text-primary"
                          : "text-foreground"
                      }`}
                    >
                      {tx.type === "penerimaan" ? "+" : "-"}
                      {formatRupiah(tx.amount)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex items-start gap-2 rounded-xl border border-primary/20 bg-secondary/60 p-3.5 text-xs text-secondary-foreground">
          <ShieldCheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>
            Seluruh angka dan berkas PDF pada halaman ini menggunakan data
            simulasi untuk keperluan transparansi demo sistem.
          </span>
        </div>
      </section>
    </div>
  );
}
