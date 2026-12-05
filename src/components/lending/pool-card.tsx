"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatCompactNumber } from "@/lib/format";
import type { LendingPool } from "@/types";

interface PoolCardProps {
  pool: LendingPool;
  className?: string;
}

function PoolCard({ pool, className = "" }: PoolCardProps) {
  const utilizationPct = pool.utilizationRate / 100;
  const utilizationColor =
    utilizationPct >= 90
      ? "bg-red-500"
      : utilizationPct >= 70
        ? "bg-amber-500"
        : "bg-emerald-500";

  return (
    <Link href={`/lending/${pool.id}`}>
      <Card
        className={`p-5 hover:border-indigo-500/50 transition-colors cursor-pointer ${className}`}
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {pool.name}
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              {pool.asset ?? "XLM"} Pool
            </p>
          </div>
          {pool.tierBoostEnabled && (
            <Badge variant="default" className="text-[10px]">
              Tier Boost
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">TVL</div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
              {formatCompactNumber(Number(pool.totalDeposits) / 1e7)} XLM
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Deposit APY
            </div>
            <div className="text-sm font-semibold text-emerald-500 tabular-nums">
              {(pool.depositApy / 100).toFixed(2)}%
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Borrow APY
            </div>
            <div className="text-sm font-semibold text-amber-500 tabular-nums">
              {(pool.borrowApy / 100).toFixed(2)}%
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Total Borrowed
            </div>
            <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 tabular-nums">
              {formatCompactNumber(Number(pool.totalBorrows) / 1e7)} XLM
            </div>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Utilization
            </span>
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300 tabular-nums">
              {utilizationPct.toFixed(1)}%
            </span>
          </div>
          <div className="h-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${utilizationColor}`}
              style={{ width: `${Math.min(utilizationPct, 100)}%` }}
            />
          </div>
        </div>
      </Card>
    </Link>
  );
}

export { PoolCard };
