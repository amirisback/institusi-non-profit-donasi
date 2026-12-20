export type DonationFrequency = "sekali" | "rutin";
export type PaymentMethod = "qris" | "bsi" | "mandiri" | "bri";
export type RegistrationRole = "relawan" | "beasiswa" | "mitra";

export interface ProgramBudgetItem {
  label: string;
  amount: number;
}

export interface ProgramUpdate {
  id: string;
  date: string;
  title: string;
  description: string;
  amountDisbursed: number;
  status: string;
}

export interface DonorRecord {
  id: string;
  name: string;
  isAnonymous: boolean;
  amount: number;
  frequency: DonationFrequency;
  message: string;
  date: string;
}

export interface DonationProgram {
  id: string;
  slug: string;
  title: string;
  category: string;
  location: string;
  image: string;
  summary: string;
  story: string[];
  beneficiariesCount: number;
  targetAmount: number;
  collectedAmount: number;
  baseDonorCount: number;
  daysLeft: number;
  featured: boolean;
  status: string;
  budgetItems: ProgramBudgetItem[];
  updates: ProgramUpdate[];
  recentDonors: DonorRecord[];
}

export interface StoredDonation {
  id: string;
  receiptCode: string;
  programSlug: string;
  programTitle: string;
  amount: number;
  frequency: DonationFrequency;
  donorName: string;
  displayName: string;
  isAnonymous: boolean;
  contact: string;
  message: string;
  paymentMethod: PaymentMethod;
  createdAt: string;
}

export interface StoredRegistration {
  id: string;
  registrationCode: string;
  role: RegistrationRole;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  institution: string;
  idNumber: string;
  motivation: string;
  createdAt: string;
}

export interface AllocationItem {
  category: string;
  amount: number;
}

export interface TransparencyPeriod {
  id: string;
  label: string;
  shortLabel: string;
  openingBalance: number;
  income: number;
  expense: number;
  allocations: AllocationItem[];
}

export interface TransparencyTransaction {
  id: string;
  date: string;
  periodId: string;
  reference: string;
  description: string;
  category: string;
  type: "penerimaan" | "penyaluran";
  amount: number;
  status: string;
}

export interface TransparencyReport {
  auditStatus: string;
  auditor: string;
  auditYear: number;
  lastUpdated: string;
  periods: TransparencyPeriod[];
  transactions: TransparencyTransaction[];
}

export interface AnnouncementItem {
  id: string;
  code: string;
  title: string;
  category: string;
  date: string;
  pinned: boolean;
  author: string;
  summary: string;
  content: string[];
}

export interface DonationProgressResult {
  totalCollected: number;
  percentage: number;
  clampedPercentage: number;
  remaining: number;
  donorCount: number;
  isFunded: boolean;
}

export interface TransparencySummaryResult {
  periodLabel: string;
  openingBalance: number;
  totalIncome: number;
  totalExpense: number;
  closingBalance: number;
  programRatio: number;
  operationalRatio: number;
  allocations: Array<{
    category: string;
    amount: number;
    percentage: number;
  }>;
}

/**
 * Formats an integer amount into Indonesian Rupiah without decimal fractions.
 */
export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(safeAmount);
}

/**
 * Formats an ISO date string (YYYY-MM-DD) into readable Indonesian date format.
 */
export function formatDateId(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return isoDate;
  }
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(parsed);
}

/**
 * Masks a donor's public display name when anonymous mode is selected.
 */
export function maskDonorName(name: string, isAnonymous: boolean): string {
  if (isAnonymous) {
    return "Hamba Allah";
  }
  const trimmed = name.trim();
  return trimmed.length > 0 ? trimmed : "Hamba Allah";
}

/**
 * Calculates real-time campaign progress combining base collected funds and local donations.
 */
export function calculateDonationProgress(
  baseCollected: number,
  extraDonations: StoredDonation[],
  targetAmount: number,
  baseDonorCount = 0
): DonationProgressResult {
  const extraSum = extraDonations.reduce((acc, item) => {
    return (
      acc + (Number.isFinite(item.amount) && item.amount > 0 ? item.amount : 0)
    );
  }, 0);

  const safeBase =
    Number.isFinite(baseCollected) && baseCollected > 0 ? baseCollected : 0;
  const safeTarget =
    Number.isFinite(targetAmount) && targetAmount > 0 ? targetAmount : 1;
  const totalCollected = safeBase + extraSum;
  const percentage = Math.round((totalCollected / safeTarget) * 100);
  const clampedPercentage = Math.min(100, Math.max(0, percentage));
  const remaining = Math.max(0, safeTarget - totalCollected);

  return {
    totalCollected,
    percentage,
    clampedPercentage,
    remaining,
    donorCount: baseDonorCount + extraDonations.length,
    isFunded: totalCollected >= safeTarget,
  };
}

/**
 * Aggregates transparency periods (single period or "all" combined).
 */
export function aggregateTransparencySummary(
  periods: TransparencyPeriod[],
  selectedPeriodId: string
): TransparencySummaryResult {
  if (periods.length === 0) {
    return {
      periodLabel: "Belum ada data",
      openingBalance: 0,
      totalIncome: 0,
      totalExpense: 0,
      closingBalance: 0,
      programRatio: 0,
      operationalRatio: 0,
      allocations: [],
    };
  }

  const targetPeriods =
    selectedPeriodId === "all"
      ? periods
      : periods.filter((period) => period.id === selectedPeriodId);

  const effectivePeriods = targetPeriods.length > 0 ? targetPeriods : periods;
  const periodLabel =
    selectedPeriodId === "all"
      ? `Tahun Buku ${effectivePeriods[0].id.slice(0, 4)} (Semua Kuartal)`
      : effectivePeriods[0].label;

  const openingBalance = effectivePeriods[0].openingBalance;
  const totalIncome = effectivePeriods.reduce((sum, p) => sum + p.income, 0);
  const totalExpense = effectivePeriods.reduce((sum, p) => sum + p.expense, 0);
  const closingBalance = openingBalance + totalIncome - totalExpense;

  const allocationMap = new Map<string, number>();
  for (const period of effectivePeriods) {
    for (const entry of period.allocations) {
      allocationMap.set(
        entry.category,
        (allocationMap.get(entry.category) ?? 0) + entry.amount
      );
    }
  }

  const allocations = Array.from(allocationMap.entries()).map(
    ([category, amount]) => ({
      category,
      amount,
      percentage:
        totalExpense > 0
          ? Number(((amount / totalExpense) * 100).toFixed(1))
          : 0,
    })
  );

  const operationalAmount = allocations
    .filter((item) => item.category.toLowerCase().includes("operasional"))
    .reduce((sum, item) => sum + item.amount, 0);

  const operationalRatio =
    totalExpense > 0
      ? Number(((operationalAmount / totalExpense) * 100).toFixed(1))
      : 0;
  const programRatio =
    totalExpense > 0 ? Number((100 - operationalRatio).toFixed(1)) : 0;

  return {
    periodLabel,
    openingBalance,
    totalIncome,
    totalExpense,
    closingBalance,
    programRatio,
    operationalRatio,
    allocations,
  };
}

/**
 * Generates an official-style online registration code.
 */
export function generateRegistrationCode(
  role: RegistrationRole,
  date: Date = new Date(),
  sequence?: number
): string {
  const prefixMap: Record<RegistrationRole, string> = {
    relawan: "REL",
    beasiswa: "BEA",
    mitra: "MTR",
  };
  const year = date.getFullYear();
  const numeric =
    sequence !== undefined
      ? Math.abs(Math.floor(sequence)) % 10000
      : Math.floor(1000 + Math.random() * 9000);
  const padded = String(numeric).padStart(4, "0");
  return `REG-${prefixMap[role]}-${year}-${padded}`;
}

/**
 * Generates a unique donation receipt code.
 */
export function generateDonationReceiptCode(
  date: Date = new Date(),
  sequence?: number
): string {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  const numeric =
    sequence !== undefined
      ? Math.abs(Math.floor(sequence)) % 10000
      : Math.floor(1000 + Math.random() * 9000);
  return `DON-${yyyy}${mm}${dd}-${String(numeric).padStart(4, "0")}`;
}

/**
 * Sorts announcements with pinned items first, then newest date descending.
 */
export function sortAnnouncements(
  items: AnnouncementItem[]
): AnnouncementItem[] {
  return [...items].sort((a, b) => {
    if (a.pinned !== b.pinned) {
      return a.pinned ? -1 : 1;
    }
    return b.date.localeCompare(a.date);
  });
}

function escapePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

/**
 * Builds a minimal, valid PDF 1.4 binary Blob containing structured plain-text lines.
 * Runs purely in memory with zero external dependencies.
 */
export function buildMinimalPdfBlob(title: string, lines: string[]): Blob {
  const safeTitle = escapePdfText(title);
  const contentCommands: string[] = [
    "BT",
    "/F1 14 Tf",
    "50 770 Td",
    `(${safeTitle}) Tj`,
    "/F1 10 Tf",
    "0 -24 Td",
  ];

  const maxLines = 42;
  for (const rawLine of lines.slice(0, maxLines)) {
    contentCommands.push(`(${escapePdfText(rawLine)}) Tj`);
    contentCommands.push("0 -15 Td");
  }
  contentCommands.push("ET");

  const streamContent = contentCommands.join("\n");
  const objects: string[] = [
    "1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n",
    "2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n",
    "3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>\nendobj\n",
    "4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n",
    `5 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
  ];

  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: "application/pdf" });
}
