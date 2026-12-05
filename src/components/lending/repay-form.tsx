"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCompactNumber } from "@/lib/format";

interface RepayFormProps {
  poolId: string;
  poolName: string;
  outstandingDebt: string;
  walletBalance: string;
  onRepay: (amount: string) => Promise<void>;
  className?: string;
}

function RepayForm({
  poolId,
  poolName,
  outstandingDebt,
  walletBalance,
  onRepay,
  className = "",
}: RepayFormProps) {
  const [amount, setAmount] = useState("");
  const [repayFull, setRepayFull] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const debtNum = Number(outstandingDebt) / 1e7;
  const balanceNum = Number(walletBalance) / 1e7;
  const amountNum = repayFull ? debtNum : Number(amount) || 0;
  const maxRepay = Math.min(debtNum, balanceNum);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (amountNum <= 0) {
      setError("Enter a valid amount");
      return;
    }
    if (amountNum > balanceNum) {
      setError("Insufficient wallet balance");
      return;
    }

    setLoading(true);
    try {
      const stroops = BigInt(Math.floor(amountNum * 1e7)).toString();
      await onRepay(stroops);
      setAmount("");
      setRepayFull(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Repayment failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <Card className={`p-6 ${className}`}>
      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
        Repay to {poolName}
      </h3>

      <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/50 p-3 mb-4 space-y-1">
        <div className="flex justify-between text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">
            Outstanding Debt
          </span>
          <span className="text-red-500 font-semibold tabular-nums">
            {formatCompactNumber(debtNum)} XLM
          </span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">
            Wallet Balance
          </span>
          <span className="text-zinc-900 dark:text-zinc-100 font-medium tabular-nums">
            {formatCompactNumber(balanceNum)} XLM
          </span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex items-center gap-3 mb-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="repayMode"
              checked={!repayFull}
              onChange={() => setRepayFull(false)}
              className="text-indigo-500"
            />
            <span className="text-sm text-zinc-700 dark:text-zinc-300">
              Partial
            </span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="repayMode"
              checked={repayFull}
              onChange={() => setRepayFull(true)}
              className="text-indigo-500"
            />
            <span className="text-sm text-zinc-700 dark:text-zinc-300">
              Full Repayment ({formatCompactNumber(debtNum)} XLM)
            </span>
          </label>
        </div>

        {!repayFull && (
          <div>
            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5 block">
              Repay Amount (XLM)
            </label>
            <Input
              type="number"
              step="0.0000001"
              min="0"
              max={maxRepay}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
            />
          </div>
        )}

        {amountNum > 0 && (
          <div className="rounded-lg bg-emerald-50 dark:bg-emerald-900/10 p-3">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-600 dark:text-zinc-400">
                Remaining After Repayment
              </span>
              <span className="text-zinc-900 dark:text-zinc-100 font-medium tabular-nums">
                {Math.max(0, debtNum - amountNum).toFixed(4)} XLM
              </span>
            </div>
          </div>
        )}

        {error && <p className="text-sm text-red-500">{error}</p>}

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={loading || amountNum <= 0}
        >
          {loading
            ? "Repaying..."
            : repayFull
              ? "Repay Full Amount"
              : "Repay"}
        </Button>
      </form>
    </Card>
  );
}

export { RepayForm };
