import { Card } from "@/components/ui/card";
import { formatCompactNumber } from "@/lib/format";

interface PoolStatsGridProps {
  stats: {
    totalDeposits: string;
    totalBorrows: string;
    utilizationRate: number;
    depositApy: number;
    borrowApy: number;
    activeBorrowers: number;
    activeDepositors: number;
  };
  className?: string;
}

function PoolStatsGrid({ stats, className = "" }: PoolStatsGridProps) {
  const items = [
    {
      label: "Total Deposits",
      value: `${formatCompactNumber(Number(stats.totalDeposits) / 1e7)} XLM`,
      color: "text-emerald-500",
    },
    {
      label: "Total Borrows",
      value: `${formatCompactNumber(Number(stats.totalBorrows) / 1e7)} XLM`,
      color: "text-amber-500",
    },
    {
      label: "Utilization",
      value: `${(stats.utilizationRate / 100).toFixed(1)}%`,
      color:
        stats.utilizationRate > 9000
          ? "text-red-500"
          : "text-zinc-900 dark:text-zinc-100",
    },
    {
      label: "Deposit APY",
      value: `${(stats.depositApy / 100).toFixed(2)}%`,
      color: "text-emerald-500",
    },
    {
      label: "Borrow APY",
      value: `${(stats.borrowApy / 100).toFixed(2)}%`,
      color: "text-amber-500",
    },
    {
      label: "Active Depositors",
      value: stats.activeDepositors.toLocaleString(),
      color: "text-zinc-900 dark:text-zinc-100",
    },
    {
      label: "Active Borrowers",
      value: stats.activeBorrowers.toLocaleString(),
      color: "text-zinc-900 dark:text-zinc-100",
    },
  ];

  return (
    <div className={`grid grid-cols-2 md:grid-cols-4 gap-3 ${className}`}>
      {items.map((item) => (
        <Card key={item.label} className="p-4">
          <div className="text-xs text-zinc-500 dark:text-zinc-400 mb-1">
            {item.label}
          </div>
          <div className={`text-lg font-semibold tabular-nums ${item.color}`}>
            {item.value}
          </div>
        </Card>
      ))}
    </div>
  );
}

export { PoolStatsGrid };
