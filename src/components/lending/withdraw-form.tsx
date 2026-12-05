"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCompactNumber } from "@/lib/format";

interface WithdrawFormProps {
  poolId: string;
  poolName: string;
  depositedBalance: string;
  earnedInterest: string;
  onWithdraw: (amount: string) => Promise<void>;
  className?: string;
}

function WithdrawForm({
  poolId,
  poolName,
  depositedBalance,
  earnedInterest,
  onWithdraw,
  className = "",
}: WithdrawFormProps) {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const depositedNum = Number(depositedBalance) / 1e7;
  const earnedNum = Number(earnedInterest) / 1e7;
  const totalAvailable = depositedNum + earnedNum;
  const amountNum = Number(amount) || 0;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (amountNum <= 0) {
      setError("Enter a valid amount");
      return;
    }
    if (amountNum > totalAvailable) {
      setError("Amount exceeds available balance");
      return;
    }

    setLoading(true);
    try {
      const stroops = BigInt(Math.floor(amountNum * 1e7)).toString();
      await onWithdraw(stroops);
      setAmount("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Withdrawal failed");
    } finally {
      setLoading(false);
    }
  }

  function handleMax() {
    setAmount(totalAvailable.toString());
  }

  return (
    <Card className={`p-6 ${className}`}>
      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
        Withdraw from {poolName}
      </h3>

      <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/50 p-3 mb-4 space-y-1">
        <div className="flex justify-between text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">Deposited</span>
          <span className="text-zinc-900 dark:text-zinc-100 font-medium tabular-nums">
            {formatCompactNumber(depositedNum)} XLM
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">
            Earned Interest
          </span>
          <span className="text-emerald-500 font-medium tabular-nums">
            +{earnedNum.toFixed(4)} XLM
          </span>
        </div>
        <div className="flex justify-between text-sm border-t border-zinc-200 dark:border-zinc-700 pt-1 mt-1">
          <span className="text-zinc-700 dark:text-zinc-300 font-medium">
            Available
          </span>
          <span className="text-zinc-900 dark:text-zinc-100 font-semibold tabular-nums">
            {formatCompactNumber(totalAvailable)} XLM
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Amount (XLM)
            </label>
            <button
              type="button"
              onClick={handleMax}
              className="text-xs text-indigo-500 hover:text-indigo-600 font-medium"
            >
              Withdraw All
            </button>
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

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button
          type="submit"
          variant="secondary"
          className="w-full"
          disabled={loading || amountNum <= 0}
        >
          {loading ? "Withdrawing..." : "Withdraw"}
        </Button>
      </form>
    </Card>
  );
}

export { WithdrawForm };
