import type { LendingPool } from "@/types";
import { Card, CardHeader, CardBody } from "@/components/ui/card";
import { formatPercentage, formatCompactNumber } from "@/lib/format";
import Link from "next/link";

interface PoolOverviewProps {
  pools: LendingPool[];
  className?: string;
}

function PoolOverview({ pools, className = "" }: PoolOverviewProps) {
  return (
    <Card className={className}>
      <CardHeader
        title="Top Lending Pools"
        action={
          <Link
            href="/lending"
            className="text-sm text-brand-600 dark:text-brand-400 hover:underline"
          >
            View All
          </Link>
        }
      />
      <CardBody className="p-0">
        {pools.length === 0 ? (
          <div className="px-6 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
            No pools available
          </div>
        ) : (
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {pools.map((pool) => (
              <Link
                key={pool.id}
                href={`/lending/${pool.id}`}
                className="flex items-center gap-4 px-6 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-full bg-brand-50 dark:bg-brand-900/20 flex items-center justify-center">
                  <span className="text-sm font-bold text-brand-600 dark:text-brand-400">
                    {pool.asset.slice(0, 2).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {pool.name}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    TVL: ${formatCompactNumber(parseFloat(pool.totalDeposited))}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {formatPercentage(pool.supplyApy)} APY
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {formatPercentage(pool.utilizationRate)} util.
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  );
}

export { PoolOverview, type PoolOverviewProps };
