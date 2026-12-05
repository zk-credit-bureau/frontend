"use client";

import { useState, useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { LtvMeter } from "@/components/lending/ltv-meter";

interface BorrowFormProps {
  poolId: string;
  poolName: string;
  borrowApy: number;
  collateralValue: string;
  currentDebt: string;
  baseLtvBps: number;
  tierBoostBps: number;
  tier: string;
  onBorrow: (amount: string) => Promise<void>;
  className?: string;
}

function BorrowForm({
  poolId,
  poolName,
  borrowApy,
  collateralValue,
  currentDebt,
  baseLtvBps,
  tierBoostBps,
  tier,
  onBorrow,
  className = "",
}: BorrowFormProps) {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const collateralNum = Number(collateralValue) / 1e7;
  const currentDebtNum = Number(currentDebt) / 1e7;
  const amountNum = Number(amount) || 0;
  const effectiveLtvBps = baseLtvBps + tierBoostBps;
  const maxBorrow = collateralNum * (effectiveLtvBps / 10000) - currentDebtNum;
  const newDebt = currentDebtNum + amountNum;
  const newLtv = collateralNum > 0 ? (newDebt / collateralNum) * 10000 : 0;

  const healthFactor = useMemo(() => {
    if (newDebt <= 0) return 999;
    const liquidationThreshold = effectiveLtvBps * 1.1;
    return (collateralNum * (liquidationThreshold / 10000)) / newDebt;
  }, [collateralNum, newDebt, effectiveLtvBps]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (amountNum <= 0) {
      setError("Enter a valid amount");
      return;
    }
    if (amountNum > maxBorrow) {
      setError("Amount exceeds borrowing capacity");
      return;
    }
    if (healthFactor < 1.05) {
      setError("Health factor would be dangerously low");
      return;
    }

    setLoading(true);
    try {
      const stroops = BigInt(Math.floor(amountNum * 1e7)).toString();
      await onBorrow(stroops);
      setAmount("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Borrow failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className={`p-6 ${className}`}>
      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
        Borrow from {poolName}
      </h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Borrow Amount (XLM)
            </label>
            <span className="text-xs text-zinc-500 dark:text-zinc-400">
              Max: {maxBorrow > 0 ? maxBorrow.toFixed(4) : "0"} XLM
            </span>
          </div>
          <Input
            type="number"
            step="0.0000001"
            min="0"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
          />
        </div>

        <LtvMeter
          currentLtvBps={Math.round(newLtv)}
          maxLtvBps={effectiveLtvBps}
          liquidationLtvBps={Math.round(effectiveLtvBps * 1.1)}
        />

        <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/50 p-3 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">
              Borrow APY
            </span>
            <span className="text-amber-500 font-medium">
              {(borrowApy / 100).toFixed(2)}%
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">
              Base LTV
            </span>
            <span className="text-zinc-900 dark:text-zinc-100 font-medium">
              {(baseLtvBps / 100).toFixed(0)}%
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-zinc-500 dark:text-zinc-400">
              Tier Boost ({tier})
            </span>
            <span className="text-indigo-500 font-medium">
              +{(tierBoostBps / 100).toFixed(0)}%
            </span>
          </div>
          <div className="flex justify-between text-sm border-t border-zinc-200 dark:border-zinc-700 pt-2 mt-2">
            <span className="text-zinc-700 dark:text-zinc-300 font-medium">
              Health Factor
            </span>
            <span
              className={`font-semibold ${
                healthFactor >= 2
                  ? "text-emerald-500"
                  : healthFactor >= 1.2
                    ? "text-amber-500"
                    : "text-red-500"
              }`}
            >
              {healthFactor >= 100 ? "Safe" : healthFactor.toFixed(2)}
            </span>
          </div>
        </div>

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={loading || amountNum <= 0 || amountNum > maxBorrow}
        >
          {loading ? "Borrowing..." : "Borrow"}
        </Button>
      </form>
    </Card>
  );
}

export { BorrowForm };
