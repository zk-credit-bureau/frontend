interface LtvMeterProps {
  currentLtvBps: number;
  maxLtvBps: number;
  liquidationLtvBps: number;
  className?: string;
}

function LtvMeter({
  currentLtvBps,
  maxLtvBps,
  liquidationLtvBps,
  className = "",
}: LtvMeterProps) {
  const currentPct = currentLtvBps / 100;
  const maxPct = maxLtvBps / 100;
  const liquidationPct = liquidationLtvBps / 100;
  const barScale = Math.max(liquidationPct, 100);
  const currentWidth = Math.min((currentPct / barScale) * 100, 100);
  const maxMarker = (maxPct / barScale) * 100;
  const liquidationMarker = (liquidationPct / barScale) * 100;

  const color =
    currentPct >= liquidationPct
      ? "bg-red-500"
      : currentPct >= maxPct * 0.9
        ? "bg-amber-500"
        : currentPct >= maxPct * 0.7
          ? "bg-yellow-500"
          : "bg-emerald-500";

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
          Loan-to-Value
        </span>
        <span className="text-xs font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">
          {currentPct.toFixed(1)}%
        </span>
      </div>

      <div className="relative h-3 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-visible">
        <div
          className={`absolute h-full rounded-full transition-all duration-500 ${color}`}
          style={{ width: `${currentWidth}%` }}
        />

        <div
          className="absolute top-0 h-full w-0.5 bg-blue-500"
          style={{ left: `${maxMarker}%` }}
          title={`Max LTV: ${maxPct.toFixed(0)}%`}
        />

        <div
          className="absolute top-0 h-full w-0.5 bg-red-500"
          style={{ left: `${liquidationMarker}%` }}
          title={`Liquidation: ${liquidationPct.toFixed(0)}%`}
        />
      </div>

      <div className="flex justify-between mt-1">
        <span className="text-[10px] text-zinc-400">0%</span>
        <div className="flex gap-3">
          <span className="text-[10px] text-blue-500">
            Max {maxPct.toFixed(0)}%
          </span>
          <span className="text-[10px] text-red-500">
            Liq {liquidationPct.toFixed(0)}%
          </span>
        </div>
      </div>
    </div>
  );
}

export { LtvMeter, type LtvMeterProps };
