import { describe, it, expect } from "vitest";
import {
  formatRupiah,
  maskDonorName,
  calculateDonationProgress,
  aggregateTransparencySummary,
  generateRegistrationCode,
  generateDonationReceiptCode,
  sortAnnouncements,
  buildMinimalPdfBlob,
  type StoredDonation,
  type TransparencyPeriod,
  type AnnouncementItem,
} from "../nonprofit";

describe("Non-Profit Domain Helpers", () => {
  it("formats Indonesian Rupiah cleanly without decimals", () => {
    const formatted = formatRupiah(250000);
    expect(formatted).toContain("250.000");
    expect(formatted).toMatch(/Rp/i);
  });

  it("masks donor name as Hamba Allah when anonymous is true", () => {
    expect(maskDonorName("Budi Santoso", true)).toBe("Hamba Allah");
    expect(maskDonorName("Budi Santoso", false)).toBe("Budi Santoso");
    expect(maskDonorName("   ", false)).toBe("Hamba Allah");
  });

  it("calculates real-time donation progress including local donations", () => {
    const localDonations: StoredDonation[] = [
      {
        id: "1",
        receiptCode: "DON-20260322-0001",
        programSlug: "beasiswa-pelita-yatim-dhuafa",
        programTitle: "Beasiswa",
        amount: 25000000,
        frequency: "sekali",
        donorName: "Andi",
        displayName: "Andi",
        isAnonymous: false,
        contact: "andi@example.com",
        message: "Semoga berkah",
        paymentMethod: "qris",
        createdAt: "2026-03-22T10:00:00.000Z",
      },
      {
        id: "2",
        receiptCode: "DON-20260322-0002",
        programSlug: "beasiswa-pelita-yatim-dhuafa",
        programTitle: "Beasiswa",
        amount: 10000000,
        frequency: "rutin",
        donorName: "Siti",
        displayName: "Hamba Allah",
        isAnonymous: true,
        contact: "",
        message: "Aamiin",
        paymentMethod: "bsi",
        createdAt: "2026-03-22T11:00:00.000Z",
      },
    ];

    const result = calculateDonationProgress(
      75000000,
      localDonations,
      100000000,
      40
    );

    expect(result.totalCollected).toBe(110000000);
    expect(result.percentage).toBe(110);
    expect(result.clampedPercentage).toBe(100);
    expect(result.remaining).toBe(0);
    expect(result.donorCount).toBe(42);
    expect(result.isFunded).toBe(true);
  });

  it("aggregates transparency periods for single and all quarters", () => {
    const periods: TransparencyPeriod[] = [
      {
        id: "2025-Q1",
        label: "Q1 2025",
        shortLabel: "Q1",
        openingBalance: 100000000,
        income: 200000000,
        expense: 150000000,
        allocations: [
          { category: "Beasiswa Yatim & Dhuafa", amount: 135000000 },
          { category: "Operasional Amanah (<10%)", amount: 15000000 },
        ],
      },
      {
        id: "2025-Q2",
        label: "Q2 2025",
        shortLabel: "Q2",
        openingBalance: 150000000,
        income: 300000000,
        expense: 250000000,
        allocations: [
          { category: "Beasiswa Yatim & Dhuafa", amount: 230000000 },
          { category: "Operasional Amanah (<10%)", amount: 20000000 },
        ],
      },
    ];

    const allSummary = aggregateTransparencySummary(periods, "all");
    expect(allSummary.openingBalance).toBe(100000000);
    expect(allSummary.totalIncome).toBe(500000000);
    expect(allSummary.totalExpense).toBe(400000000);
    expect(allSummary.closingBalance).toBe(200000000);
    expect(allSummary.operationalRatio).toBeCloseTo(8.8, 1);
    expect(allSummary.programRatio).toBeCloseTo(91.2, 1);

    const q2Summary = aggregateTransparencySummary(periods, "2025-Q2");
    expect(q2Summary.periodLabel).toBe("Q2 2025");
    expect(q2Summary.totalIncome).toBe(300000000);
    expect(q2Summary.closingBalance).toBe(200000000);
  });

  it("generates deterministic formatted registration and receipt codes", () => {
    const fixedDate = new Date("2026-03-22T00:00:00.000Z");
    expect(generateRegistrationCode("relawan", fixedDate, 42)).toBe(
      "REG-REL-2026-0042"
    );
    expect(generateRegistrationCode("beasiswa", fixedDate, 7)).toBe(
      "REG-BEA-2026-0007"
    );
    expect(generateRegistrationCode("mitra", fixedDate, 9912)).toBe(
      "REG-MTR-2026-9912"
    );
    expect(generateDonationReceiptCode(fixedDate, 15)).toBe(
      "DON-20260322-0015"
    );
  });

  it("sorts pinned announcements ahead of regular items by newest date", () => {
    const items: AnnouncementItem[] = [
      {
        id: "1",
        code: "A1",
        title: "Regular New",
        category: "Agenda",
        date: "2026-03-20",
        pinned: false,
        author: "Admin",
        summary: "Summary",
        content: ["Body"],
      },
      {
        id: "2",
        code: "A2",
        title: "Pinned Old",
        category: "Edaran",
        date: "2026-01-10",
        pinned: true,
        author: "Admin",
        summary: "Summary",
        content: ["Body"],
      },
      {
        id: "3",
        code: "A3",
        title: "Pinned New",
        category: "Laporan",
        date: "2026-03-01",
        pinned: true,
        author: "Admin",
        summary: "Summary",
        content: ["Body"],
      },
    ];

    const sorted = sortAnnouncements(items);
    expect(sorted.map((item) => item.id)).toEqual(["3", "2", "1"]);
  });

  it("builds a valid minimal PDF blob for simulated report downloads", async () => {
    const blob = buildMinimalPdfBlob("Laporan Transparansi", [
      "Periode: Q4 2025",
      "Total Penerimaan: Rp748.000.000",
    ]);
    expect(blob.type).toBe("application/pdf");
    const content = await blob.text();
    expect(content.startsWith("%PDF-1.4")).toBe(true);
    expect(content).toContain("Laporan Transparansi");
    expect(content).toContain("%%EOF");
  });
});
