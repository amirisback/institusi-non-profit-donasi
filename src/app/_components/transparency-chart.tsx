import { formatRupiah, type TransparencyPeriod } from "@/lib/nonprofit";

interface AllocationChartItem {
  category: string;
  amount: number;
  percentage: number;
}

interface AllocationDonutChartProps {
  allocations: AllocationChartItem[];
  totalExpense: number;
  programRatio: number;
}

const SLICE_COLOR_CLASSES = [
  "stroke-chart-1",
  "stroke-chart-2",
  "stroke-chart-3",
  "stroke-chart-4",
  "stroke-chart-5",
];

const DOT_COLOR_CLASSES = [
  "bg-chart-1",
  "bg-chart-2",
  "bg-chart-3",
  "bg-chart-4",
  "bg-chart-5",
];

export function AllocationDonutChart({
  allocations,
  totalExpense,
  programRatio,
}: AllocationDonutChartProps) {
  const radius = 72;
  const circumference = 2 * Math.PI * radius;

  const segments = allocations.reduce<
    Array<
      AllocationChartItem & {
        dashLength: number;
        dashOffset: number;
        strokeClass: string;
        dotClass: string;
      }
    >
  >((acc, item, index) => {
    const previousTotal = acc.reduce((sum, seg) => sum + seg.dashLength, 0);
    const ratio = totalExpense > 0 ? item.amount / totalExpense : 0;
    const dashLength = ratio * circumference;
    acc.push({
      ...item,
      dashLength,
      dashOffset: -previousTotal,
      strokeClass: SLICE_COLOR_CLASSES[index % SLICE_COLOR_CLASSES.length],
      dotClass: DOT_COLOR_CLASSES[index % DOT_COLOR_CLASSES.length],
    });
    return acc;
  }, []);

  return (
    <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
      <div className="relative flex h-52 w-52 shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full -rotate-90"
          role="img"
          aria-label={`Diagram alokasi dana: ${programRatio}% untuk program sosial`}
        >
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            strokeWidth="24"
            className="stroke-muted"
          />
          {segments.map((segment) => (
            <circle
              key={segment.category}
              cx="100"
              cy="100"
              r={radius}
              fill="none"
              strokeWidth="24"
              strokeDasharray={`${segment.dashLength} ${circumference}`}
              strokeDashoffset={segment.dashOffset}
              className={`${segment.strokeClass} transition-all duration-500`}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="tabular-nums text-3xl font-extrabold text-primary">
            {programRatio}%
          </span>
          <span className="mt-0.5 text-xs font-medium text-muted-foreground">
            Pos Program
          </span>
        </div>
      </div>

      <ul className="w-full flex-1 space-y-3">
        {segments.map((segment) => (
          <li
            key={segment.category}
            className="flex items-start justify-between gap-3 border-b border-border/60 pb-2.5 last:border-b-0 last:pb-0"
          >
            <div className="flex items-start gap-2.5">
              <span
                className={`mt-1.5 h-3 w-3 shrink-0 rounded-full ${segment.dotClass}`}
                aria-hidden="true"
              />
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {segment.category}
                </p>
                <p className="tabular-nums text-xs text-muted-foreground">
                  {formatRupiah(segment.amount)}
                </p>
              </div>
            </div>
            <span className="tabular-nums rounded-md bg-muted px-2 py-0.5 text-xs font-bold text-foreground">
              {segment.percentage}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface CashflowBarChartProps {
  periods: TransparencyPeriod[];
}

export function CashflowBarChart({ periods }: CashflowBarChartProps) {
  const maxVal = Math.max(
    1,
    ...periods.flatMap((period) => [period.income, period.expense])
  );
  const chartHeight = 170;
  const topPad = 20;
  const groupWidth = 100;
  const viewWidth = Math.max(360, periods.length * groupWidth + 40);

  return (
    <div className="w-full">
      <div className="mb-4 flex flex-wrap items-center gap-4 text-xs font-medium text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-xs bg-chart-1" aria-hidden="true" />
          Penerimaan Dana
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-xs bg-chart-3" aria-hidden="true" />
          Penyaluran Dana
        </span>
      </div>

      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${viewWidth} 230`}
          className="h-60 w-full min-w-[340px]"
          role="img"
          aria-label="Grafik perbandingan penerimaan dan penyaluran dana per kuartal"
        >
          {/* Baseline gridlines */}
          {[0, 0.5, 1].map((step) => {
            const y = topPad + chartHeight * (1 - step);
            return (
              <line
                key={step}
                x1="12"
                y1={y}
                x2={viewWidth - 12}
                y2={y}
                className="stroke-border"
                strokeDasharray={step === 0 ? undefined : "4 4"}
                strokeWidth="1"
              />
            );
          })}

          {periods.map((period, idx) => {
            const xBase = 34 + idx * groupWidth;
            const incomeH = (period.income / maxVal) * chartHeight;
            const expenseH = (period.expense / maxVal) * chartHeight;
            const incomeY = topPad + chartHeight - incomeH;
            const expenseY = topPad + chartHeight - expenseH;
            const incomeJuta = Math.round(period.income / 1_000_000);
            const expenseJuta = Math.round(period.expense / 1_000_000);

            return (
              <g key={period.id}>
                <rect
                  x={xBase}
                  y={incomeY}
                  width="26"
                  height={incomeH}
                  rx="6"
                  className="fill-chart-1"
                />
                <text
                  x={xBase + 13}
                  y={Math.max(12, incomeY - 6)}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[10px] font-semibold"
                >
                  {incomeJuta}jt
                </text>

                <rect
                  x={xBase + 32}
                  y={expenseY}
                  width="26"
                  height={expenseH}
                  rx="6"
                  className="fill-chart-3"
                />
                <text
                  x={xBase + 45}
                  y={Math.max(12, expenseY - 6)}
                  textAnchor="middle"
                  className="fill-muted-foreground text-[10px] font-semibold"
                >
                  {expenseJuta}jt
                </text>

                <text
                  x={xBase + 29}
                  y={topPad + chartHeight + 22}
                  textAnchor="middle"
                  className="fill-foreground text-[11px] font-semibold"
                >
                  {period.shortLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
