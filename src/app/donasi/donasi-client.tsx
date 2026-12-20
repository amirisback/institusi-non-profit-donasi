"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type FormEvent } from "react";
import { OFFICIAL_BANK_ACCOUNTS } from "@/data/foundation";
import {
  calculateDonationProgress,
  formatRupiah,
  generateDonationReceiptCode,
  maskDonorName,
  type DonationFrequency,
  type DonationProgram,
  type PaymentMethod,
  type StoredDonation,
} from "@/lib/nonprofit";
import { saveDonation, useStoredDonations } from "@/lib/storage";
import { CampaignCard } from "@/app/_components/campaign-card";
import { CopyButton } from "@/app/_components/copy-button";
import { DonationProgress } from "@/app/_components/donation-progress";
import {
  CheckIcon,
  HeartHandIcon,
  ShieldCheckIcon,
} from "@/app/_components/icons";

interface DonasiClientProps {
  programs: DonationProgram[];
  initialProgramSlug?: string;
}

const QUICK_AMOUNTS = [50000, 100000, 250000, 500000, 1000000];
const CATEGORIES = [
  "Semua",
  "Beasiswa",
  "Perpustakaan",
  "Fasilitas",
  "Kemanusiaan",
];

export function DonasiClient({
  programs,
  initialProgramSlug,
}: DonasiClientProps) {
  const defaultSlug =
    programs.find((item) => item.slug === initialProgramSlug)?.slug ??
    programs[0]?.slug ??
    "";

  const storedDonations = useStoredDonations();

  const [categoryFilter, setCategoryFilter] = useState("Semua");
  const [selectedSlug, setSelectedSlug] = useState(defaultSlug);
  const [frequency, setFrequency] = useState<DonationFrequency>("sekali");
  const [selectedAmount, setSelectedAmount] = useState<number>(100000);
  const [customAmount, setCustomAmount] = useState("");
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [donorName, setDonorName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("qris");
  const [errorText, setErrorText] = useState("");
  const [receipt, setReceipt] = useState<StoredDonation | null>(null);

  const selectedProgram =
    programs.find((item) => item.slug === selectedSlug) ?? programs[0];

  const selectedProgramDonations = storedDonations.filter(
    (item) => item.programSlug === selectedProgram?.slug
  );

  const selectedProgress = selectedProgram
    ? calculateDonationProgress(
        selectedProgram.collectedAmount,
        selectedProgramDonations,
        selectedProgram.targetAmount,
        selectedProgram.baseDonorCount
      )
    : null;

  const filteredPrograms =
    categoryFilter === "Semua"
      ? programs
      : programs.filter((item) => item.category === categoryFilter);

  const parsedCustomAmount = Number(customAmount.replace(/\D/g, ""));
  const effectiveAmount =
    customAmount.trim().length > 0 ? parsedCustomAmount : selectedAmount;

  function handleSelectQuickAmount(amount: number): void {
    setSelectedAmount(amount);
    setCustomAmount("");
    setErrorText("");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    if (!selectedProgram) {
      return;
    }

    if (!Number.isFinite(effectiveAmount) || effectiveAmount < 10000) {
      setErrorText("Nominal donasi minimal adalah Rp10.000.");
      return;
    }

    if (!isAnonymous && donorName.trim().length < 2) {
      setErrorText(
        "Silakan isi nama lengkap atau aktifkan opsi Hamba Allah / Anonim."
      );
      return;
    }

    const displayName = maskDonorName(donorName, isAnonymous);
    const newDonation: StoredDonation = {
      id: `${Date.now()}`,
      receiptCode: generateDonationReceiptCode(),
      programSlug: selectedProgram.slug,
      programTitle: selectedProgram.title,
      amount: effectiveAmount,
      frequency,
      donorName: donorName.trim(),
      displayName,
      isAnonymous,
      contact: contact.trim(),
      message: message.trim(),
      paymentMethod,
      createdAt: new Date().toISOString(),
    };

    saveDonation(newDonation);
    setReceipt(newDonation);
    setErrorText("");
    setMessage("");
  }

  const activeBankAccount =
    paymentMethod === "qris"
      ? null
      : (OFFICIAL_BANK_ACCOUNTS.find(
          (account) => account.id === paymentMethod
        ) ?? null);

  return (
    <div className="space-y-14">
      {/* Interactive Form + Active Campaign Preview */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-xs sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
                  Formulir Donasi Amanah
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Konfirmasi simulasi langsung memperbarui progres kampanye di
                  perangkat Anda.
                </p>
              </div>
              <span className="rounded-full bg-accent-soft px-3 py-1 text-xs font-semibold text-accent-soft-foreground">
                Mode Simulasi
              </span>
            </div>

            {receipt ? (
              <div className="mt-6 space-y-5 rounded-2xl border border-primary/30 bg-secondary/75 p-6">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <CheckIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold text-foreground">
                      Terima Kasih, Donasi Tercatat!
                    </h3>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Progres dana untuk{" "}
                      <strong className="text-foreground">
                        {receipt.programTitle}
                      </strong>{" "}
                      telah diperbarui secara real-time di perangkat ini.
                    </p>
                  </div>
                </div>

                <dl className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-card p-4 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Nomor Tanda Terima
                    </dt>
                    <dd className="mt-0.5 font-mono font-bold text-primary">
                      {receipt.receiptCode}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">Nominal</dt>
                    <dd className="tabular-nums mt-0.5 font-bold text-foreground">
                      {formatRupiah(receipt.amount)} (
                      {receipt.frequency === "rutin"
                        ? "Rutin Bulanan"
                        : "Satu Kali"}
                      )
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Nama Tercatat Publik
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground">
                      {receipt.displayName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted-foreground">
                      Metode Pembayaran
                    </dt>
                    <dd className="mt-0.5 font-semibold text-foreground uppercase">
                      {receipt.paymentMethod === "qris"
                        ? "QRIS Resmi"
                        : `Transfer ${receipt.paymentMethod.toUpperCase()}`}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <CopyButton
                    value={receipt.receiptCode}
                    label="Salin Kode Kuitansi"
                    copiedLabel="Kode Disalin"
                  />
                  <Link
                    href={`/program/${receipt.programSlug}`}
                    className="inline-flex min-h-9 items-center rounded-lg border border-primary/30 bg-card px-3.5 text-xs font-semibold text-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    Lihat Progres Program
                  </Link>
                  <button
                    type="button"
                    onClick={() => setReceipt(null)}
                    className="inline-flex min-h-9 items-center rounded-lg bg-primary px-4 text-xs font-semibold text-primary-foreground hover:opacity-92"
                  >
                    Donasi Lagi
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="mt-6 space-y-6"
                noValidate
              >
                {/* Program selector */}
                <div>
                  <label
                    htmlFor="program-select"
                    className="block text-sm font-bold text-foreground"
                  >
                    1. Pilih Program Donasi
                  </label>
                  <select
                    id="program-select"
                    value={selectedSlug}
                    onChange={(event) => setSelectedSlug(event.target.value)}
                    className="mt-2 min-h-12 w-full rounded-xl border border-input bg-background px-4 text-sm font-medium text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {programs.map((program) => (
                      <option key={program.id} value={program.slug}>
                        [{program.category}] {program.title}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Frequency toggle */}
                <fieldset>
                  <legend className="text-sm font-bold text-foreground">
                    2. Frekuensi Donasi
                  </legend>
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    {(
                      [
                        {
                          value: "sekali",
                          label: "Satu Kali",
                          desc: "Kontribusi tunggal",
                        },
                        {
                          value: "rutin",
                          label: "Rutin Bulanan",
                          desc: "Komitmen tiap bulan",
                        },
                      ] as const
                    ).map((opt) => {
                      const active = frequency === opt.value;
                      return (
                        <button
                          key={opt.value}
                          type="button"
                          onClick={() => setFrequency(opt.value)}
                          aria-pressed={active}
                          className={`flex min-h-14 flex-col items-start justify-center rounded-xl border px-4 py-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            active
                              ? "border-primary bg-secondary text-primary"
                              : "border-border bg-background text-foreground hover:border-primary/40"
                          }`}
                        >
                          <span className="text-sm font-bold">{opt.label}</span>
                          <span className="text-xs text-muted-foreground">
                            {opt.desc}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {/* Nominal selection */}
                <fieldset>
                  <legend className="text-sm font-bold text-foreground">
                    3. Pilih Nominal Donasi
                  </legend>
                  <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {QUICK_AMOUNTS.map((amount) => {
                      const active =
                        customAmount.trim().length === 0 &&
                        selectedAmount === amount;
                      return (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => handleSelectQuickAmount(amount)}
                          aria-pressed={active}
                          className={`tabular-nums min-h-12 rounded-xl border px-3 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            active
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border bg-background text-foreground hover:border-primary/50"
                          }`}
                        >
                          {formatRupiah(amount)}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3">
                    <label
                      htmlFor="custom-amount"
                      className="block text-xs font-semibold text-muted-foreground"
                    >
                      Atau masukkan nominal lain (minimal Rp10.000)
                    </label>
                    <div className="relative mt-1.5">
                      <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground">
                        Rp
                      </span>
                      <input
                        id="custom-amount"
                        type="text"
                        inputMode="numeric"
                        placeholder="Contoh: 150000"
                        value={customAmount}
                        onChange={(event) => {
                          setCustomAmount(
                            event.target.value.replace(/[^\d]/g, "")
                          );
                          setErrorText("");
                        }}
                        className="tabular-nums min-h-12 w-full rounded-xl border border-input bg-background pl-11 pr-4 text-sm font-semibold text-foreground placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </div>
                  </div>
                </fieldset>

                {/* Donor Identity */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/45 p-3.5">
                    <input
                      id="anonymous-toggle"
                      type="checkbox"
                      checked={isAnonymous}
                      onChange={(event) => {
                        setIsAnonymous(event.target.checked);
                        setErrorText("");
                      }}
                      className="mt-0.5 h-5 w-5 rounded border-input accent-primary"
                    />
                    <label
                      htmlFor="anonymous-toggle"
                      className="cursor-pointer text-sm"
                    >
                      <span className="block font-bold text-foreground">
                        Sembunyikan nama saya (Hamba Allah / Anonim)
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        Identitas Anda di daftar publik donatur akan tampil
                        sebagai “Hamba Allah”.
                      </span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="donor-name"
                        className="block text-sm font-semibold text-foreground"
                      >
                        Nama Lengkap{" "}
                        {!isAnonymous && (
                          <span className="text-destructive">*</span>
                        )}
                      </label>
                      <input
                        id="donor-name"
                        type="text"
                        autoComplete="name"
                        placeholder={
                          isAnonymous
                            ? "Opsional (akan disamarkan)"
                            : "Nama sesuai KTP / panggilan"
                        }
                        value={donorName}
                        onChange={(event) => {
                          setDonorName(event.target.value);
                          setErrorText("");
                        }}
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="donor-contact"
                        className="block text-sm font-semibold text-foreground"
                      >
                        WhatsApp / Email (Opsional)
                      </label>
                      <input
                        id="donor-contact"
                        type="text"
                        autoComplete="email"
                        placeholder="Untuk laporan penyaluran"
                        value={contact}
                        onChange={(event) => setContact(event.target.value)}
                        className="mt-1.5 min-h-11 w-full rounded-xl border border-input bg-background px-3.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="donor-message"
                      className="block text-sm font-semibold text-foreground"
                    >
                      Doa atau Pesan Dukungan (Opsional)
                    </label>
                    <textarea
                      id="donor-message"
                      rows={3}
                      placeholder="Tuliskan doa terbaik bagi penerima manfaat..."
                      value={message}
                      onChange={(event) => setMessage(event.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>
                </div>

                {/* Payment method */}
                <fieldset>
                  <legend className="text-sm font-bold text-foreground">
                    4. Metode Pembayaran Resmi Lembaga
                  </legend>
                  <div className="mt-2 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {(
                      [
                        { id: "qris", label: "QRIS" },
                        { id: "bsi", label: "BSI" },
                        { id: "mandiri", label: "Mandiri" },
                        { id: "bri", label: "BRI" },
                      ] as const
                    ).map((method) => {
                      const active = paymentMethod === method.id;
                      return (
                        <button
                          key={method.id}
                          type="button"
                          onClick={() => setPaymentMethod(method.id)}
                          aria-pressed={active}
                          className={`min-h-11 rounded-xl border px-3 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                            active
                              ? "border-primary bg-secondary text-primary"
                              : "border-border bg-background text-foreground hover:border-primary/40"
                          }`}
                        >
                          {method.label}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-4 rounded-2xl border border-border bg-muted/45 p-4">
                    {paymentMethod === "qris" ? (
                      <div className="flex flex-col items-center gap-4 sm:flex-row">
                        <Image
                          src="/images/qris-simulasi.svg"
                          alt="Kode QRIS simulasi resmi Yayasan Cahaya Ilmu Nusantara"
                          width={168}
                          height={192}
                          className="h-44 w-auto rounded-xl border border-border bg-white shadow-xs"
                        />
                        <div className="space-y-2 text-center sm:text-left">
                          <p className="text-sm font-bold text-foreground">
                            QRIS Resmi — Yayasan Cahaya Ilmu Nusantara
                          </p>
                          <p className="text-xs leading-relaxed text-muted-foreground">
                            Dapat dipindai menggunakan mobile banking atau
                            dompet digital mana pun. Pada mode demo ini, tidak
                            ada dana nyata yang ditarik saat Anda menekan tombol
                            konfirmasi.
                          </p>
                          <p className="tabular-nums text-sm font-extrabold text-primary">
                            Total:{" "}
                            {effectiveAmount >= 10000
                              ? formatRupiah(effectiveAmount)
                              : "Rp0"}
                          </p>
                        </div>
                      </div>
                    ) : (
                      activeBankAccount && (
                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                          <div>
                            <p className="text-sm font-bold text-foreground">
                              {activeBankAccount.bankName}
                            </p>
                            <p className="mt-1 font-mono text-lg font-extrabold tracking-wide text-primary">
                              {activeBankAccount.accountNumber}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              a.n. {activeBankAccount.accountHolder} ·{" "}
                              {activeBankAccount.branch}
                            </p>
                          </div>
                          <CopyButton
                            value={activeBankAccount.accountNumber.replace(
                              /\s+/g,
                              ""
                            )}
                            label="Salin Rekening"
                            copiedLabel="Tersalin"
                          />
                        </div>
                      )
                    )}
                  </div>
                </fieldset>

                {errorText && (
                  <p
                    role="alert"
                    className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm font-semibold text-destructive"
                  >
                    {errorText}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 text-base font-bold text-primary-foreground shadow-sm transition-opacity hover:opacity-92 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <HeartHandIcon className="h-5 w-5" />
                  <span>
                    Konfirmasi Donasi{" "}
                    {effectiveAmount >= 10000
                      ? formatRupiah(effectiveAmount)
                      : ""}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Sticky Active Program Summary & Recent Donors */}
        <aside className="space-y-6 lg:col-span-5">
          {selectedProgram && selectedProgress && (
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-xs">
              <Image
                src={selectedProgram.image}
                alt={selectedProgram.title}
                width={640}
                height={400}
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-6">
                <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-primary">
                  {selectedProgram.category}
                </span>
                <h3 className="mt-2 text-lg font-extrabold text-foreground">
                  {selectedProgram.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {selectedProgram.summary}
                </p>

                <div className="mt-5">
                  <DonationProgress
                    percentage={selectedProgress.clampedPercentage}
                    label={`Progres ${selectedProgram.title}`}
                  />
                  <div className="mt-2.5 flex items-baseline justify-between gap-2">
                    <span className="tabular-nums text-base font-extrabold text-primary">
                      {formatRupiah(selectedProgress.totalCollected)}
                    </span>
                    <span className="tabular-nums text-xs font-semibold text-muted-foreground">
                      dari {formatRupiah(selectedProgram.targetAmount)} (
                      {selectedProgress.percentage}%)
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-2 rounded-xl border border-primary/20 bg-secondary/70 p-3 text-xs text-secondary-foreground">
                  <ShieldCheckIcon className="h-4 w-4 shrink-0 text-primary" />
                  <span>
                    Seluruh rekening resmi atas nama{" "}
                    <strong>Yayasan Cahaya Ilmu Nusantara</strong>.
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Latest Donations Feed */}
          <div className="rounded-3xl border border-border bg-card p-6 shadow-xs">
            <h3 className="text-base font-extrabold text-foreground">
              Donatur Terbaru (Tercatat Real-Time)
            </h3>
            <ul className="mt-4 space-y-3">
              {selectedProgramDonations.slice(0, 4).map((donor) => (
                <li
                  key={donor.id}
                  className="rounded-xl border border-primary/25 bg-secondary/55 p-3.5 text-sm"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold text-foreground">
                      {donor.displayName}
                    </span>
                    <span className="tabular-nums font-bold text-primary">
                      {formatRupiah(donor.amount)}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] font-medium text-muted-foreground">
                    Baru saja ·{" "}
                    {donor.frequency === "rutin"
                      ? "Donasi Rutin Bulanan"
                      : "Donasi Satu Kali"}
                  </p>
                  {donor.message && (
                    <p className="mt-1.5 text-xs italic text-foreground/85">
                      “{donor.message}”
                    </p>
                  )}
                </li>
              ))}
              {selectedProgram?.recentDonors.map((donor) => (
                <li
                  key={donor.id}
                  className="rounded-xl border border-border bg-muted/40 p-3.5 text-sm"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-bold text-foreground">
                      {donor.name}
                    </span>
                    <span className="tabular-nums font-bold text-primary">
                      {formatRupiah(donor.amount)}
                    </span>
                  </div>
                  {donor.message && (
                    <p className="mt-1.5 text-xs italic text-muted-foreground">
                      “{donor.message}”
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </section>

      {/* Full Campaign Catalog */}
      <section aria-labelledby="all-programs-heading">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="all-programs-heading"
              className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
            >
              Semua Program Penggalangan Dana
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Pilih program untuk membaca cerita penerima manfaat, rincian
              anggaran, dan laporan penyaluran.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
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
                      : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredPrograms.map((program) => (
            <CampaignCard key={program.id} program={program} />
          ))}
        </div>
      </section>
    </div>
  );
}
