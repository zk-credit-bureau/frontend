"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LtvMeter } from "@/components/lending/ltv-meter";
import { formatCompactNumber, formatHealthFactor } from "@/lib/format";
import type { UserPosition } from "@/types";

interface PositionCardProps {
  position: UserPosition;
  className?: string;
}

function PositionCard({ position, className = "" }: PositionCardProps) {
  const deposited = Number(position.deposited) / 1e7;
  const borrowed = Number(position.borrowed) / 1e7;
  const earnedInterest = Number(position.earnedInterest ?? "0") / 1e7;
  const hasDebt = borrowed > 0;

  const healthColor =
    position.healthFactor >= 2
      ? "text-emerald-500"
      : position.healthFactor >= 1.2
        ? "text-amber-500"
        : "text-red-500";

  return (
    <Link href={`/lending/${position.poolId}`}>
      <Card
        className={`p-5 hover:border-indigo-500/50 transition-colors cursor-pointer ${className}`}
      >
        <div className="flex items-start justify-between mb-3">
          <div>
            <h4 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {position.poolName}
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              {position.asset ?? "XLM"} Pool
            </p>
          </div>
          {hasDebt && (
            <Badge
              variant={
                position.healthFactor >= 2
                  ? "success"
                  : position.healthFactor >= 1.2
                    ? "warning"
                    : "danger"
              }
            >
              HF: {formatHealthFactor(position.healthFactor)}
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 mb-4">
          <div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Deposited
            </div>
            <div className="text-sm font-semibold text-emerald-500 tabular-nums">
              {formatCompactNumber(deposited)} XLM
            </div>
          </div>
          <div>
            <div className="text-xs text-zinc-500 dark:text-zinc-400">
              Earned
            </div>
            <div className="text-sm font-semibold text-emerald-400 tabular-nums">
              +{earnedInterest.toFixed(4)} XLM
            </div>
          </div>
          {hasDebt && (
            <>
              <div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  Borrowed
                </div>
                <div className="text-sm font-semibold text-amber-500 tabular-nums">
                  {formatCompactNumber(borrowed)} XLM
                </div>
              </div>
              <div>
                <div className="text-xs text-zinc-500 dark:text-zinc-400">
                  Health Factor
                </div>
                <div className={`text-sm font-semibold tabular-nums ${healthColor}`}>
                  {formatHealthFactor(position.healthFactor)}
                </div>
              </div>
            </>
          )}
        </div>

        {hasDebt && (
          <LtvMeter
            currentLtvBps={position.currentLtvBps ?? 0}
            maxLtvBps={position.maxLtvBps ?? 6000}
            liquidationLtvBps={position.liquidationLtvBps ?? 8000}
          />
        )}
      </Card>
    </Link>
  );
}

export { PositionCard };
