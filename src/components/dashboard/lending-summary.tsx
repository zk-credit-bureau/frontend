import { Card, CardHeader, CardBody } from "@/components/ui/card";
import { formatStellarAmount } from "@/lib/format";

interface LendingSummaryProps {
  totalDeposited: string;
  totalBorrowed: string;
  netPosition: string;
  healthFactor: number;
  className?: string;
}

function LendingSummary({
  totalDeposited,
  totalBorrowed,
  netPosition,
  healthFactor,
  className = "",
}: LendingSummaryProps) {
  const hfColor =
    healthFactor > 2
      ? "text-emerald-600 dark:text-emerald-400"
      : healthFactor > 1.2
        ? "text-amber-600 dark:text-amber-400"
        : "text-red-600 dark:text-red-400";

  return (
    <Card className={className}>
      <CardHeader title="Lending Summary" />
      <CardBody>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              Total Deposited
            </p>
            <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">
              {formatStellarAmount(totalDeposited)} XLM
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              Total Borrowed
            </p>
            <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">
              {formatStellarAmount(totalBorrowed)} XLM
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              Net Position
            </p>
            <p className="mt-1 text-lg font-bold text-zinc-900 dark:text-zinc-100">
              {formatStellarAmount(netPosition)} XLM
            </p>
          </div>
          <div>
            <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
              Health Factor
            </p>
            <p className={`mt-1 text-lg font-bold ${hfColor}`}>
              {healthFactor > 100 ? ">100" : healthFactor.toFixed(2)}
            </p>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}

export { LendingSummary, type LendingSummaryProps };
