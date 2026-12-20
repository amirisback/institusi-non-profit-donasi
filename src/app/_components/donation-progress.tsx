interface DonationProgressProps {
  percentage: number;
  label: string;
  compact?: boolean;
}

export function DonationProgress({
  percentage,
  label,
  compact = false,
}: DonationProgressProps) {
  const clamped = Math.min(100, Math.max(0, percentage));

  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
      className={`w-full overflow-hidden rounded-full bg-muted ${
        compact ? "h-2" : "h-2.5"
      }`}
    >
      <svg
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="block h-full w-full"
        aria-hidden="true"
      >
        <rect
          x="0"
          y="0"
          width={clamped}
          height="10"
          rx="5"
          className="fill-primary transition-all duration-500 ease-out"
        />
      </svg>
    </div>
  );
}
