import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TierBoostInfoProps {
  currentTier: string;
  baseLtvBps: number;
  tierBoostBps: number;
  className?: string;
}

const tierData: Record<
  string,
  { label: string; color: string; boostBps: number }
> = {
  prime: { label: "Prime", color: "#10b981", boostBps: 2000 },
  near_prime: { label: "Near Prime", color: "#3b82f6", boostBps: 1200 },
  subprime: { label: "Subprime", color: "#f59e0b", boostBps: 500 },
  deep_subprime: { label: "Deep Subprime", color: "#ef4444", boostBps: 0 },
  unscored: { label: "Unscored", color: "#6b7280", boostBps: 0 },
};

function TierBoostInfo({
  currentTier,
  baseLtvBps,
  tierBoostBps,
  className = "",
}: TierBoostInfoProps) {
  const effectiveLtv = (baseLtvBps + tierBoostBps) / 100;
  const baseLtv = baseLtvBps / 100;
  const boostPct = tierBoostBps / 100;

  return (
    <Card className={`p-5 ${className}`}>
      <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-3">
        Credit Tier LTV Boost
      </h4>

      <div className="flex items-center gap-3 mb-4">
        <div
          className="h-10 w-10 rounded-full flex items-center justify-center text-white text-sm font-bold"
          style={{
            backgroundColor:
              tierData[currentTier]?.color ?? "#6b7280",
          }}
        >
          {effectiveLtv.toFixed(0)}%
        </div>
        <div>
          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {tierData[currentTier]?.label ?? "Unknown"} Tier
          </div>
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            {baseLtv.toFixed(0)}% base + {boostPct.toFixed(0)}% boost ={" "}
            {effectiveLtv.toFixed(0)}% effective LTV
          </div>
        </div>
      </div>

      <div className="space-y-2">
        {Object.entries(tierData).map(([key, data]) => {
          const isCurrent = key === currentTier;
          const tierEffective = baseLtvBps + data.boostBps;

          return (
            <div
              key={key}
              className={`flex items-center justify-between py-1.5 px-2 rounded text-sm ${
                isCurrent
                  ? "bg-indigo-50 dark:bg-indigo-900/15"
                  : ""
              }`}
            >
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: data.color }}
                />
                <span className="text-zinc-700 dark:text-zinc-300">
                  {data.label}
                </span>
                {isCurrent && (
                  <Badge variant="default" className="text-[10px] ml-1">
                    Current
                  </Badge>
                )}
              </div>
              <div className="flex items-center gap-2 tabular-nums">
                <span className="text-zinc-500 dark:text-zinc-400">
                  +{(data.boostBps / 100).toFixed(0)}%
                </span>
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  {(tierEffective / 100).toFixed(0)}% LTV
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

export { TierBoostInfo };
