"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { formatCompactNumber } from "@/lib/format";

interface DepositFormProps {
  poolId: string;
  poolName: string;
  depositApy: number;
  walletBalance: string;
  onDeposit: (amount: string) => Promise<void>;
  className?: string;
}

function DepositForm({
  poolId,
  poolName,
  depositApy,
  walletBalance,
  onDeposit,
  className = "",
}: DepositFormProps) {
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const balanceNum = Number(walletBalance) / 1e7;
  const amountNum = Number(amount) || 0;
  const estimatedYearlyYield = amountNum * (depositApy / 10000);
  const estimatedMonthlyYield = estimatedYearlyYield / 12;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (amountNum <= 0) {
      setError("Enter a valid amount");
      return;
    }
    if (amountNum > balanceNum) {
      setError("Insufficient balance");
      return;
    }

    setLoading(true);
    try {
      const stroops = BigInt(Math.floor(amountNum * 1e7)).toString();
      await onDeposit(stroops);
      setAmount("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Deposit failed");
    } finally {
      setLoading(false);
    }
  }

  function handleMax() {
    setAmount(balanceNum.toString());
  }

  return (
    <Card className={`p-6 ${className}`}>
      <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
        Deposit to {poolName}
      </h3>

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
              Max: {formatCompactNumber(balanceNum)}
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

        {amountNum > 0 && (
          <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/50 p-3 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-zinc-500 dark:text-zinc-400">
                Deposit APY
              </span>
              <span className="text-emerald-500 font-medium">
                {(depositApy / 100).toFixed(2)}%
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-500 dark:text-zinc-400">
                Est. Monthly Yield
              </span>
              <span className="text-zinc-900 dark:text-zinc-100 font-medium tabular-nums">
                {estimatedMonthlyYield.toFixed(4)} XLM
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-zinc-500 dark:text-zinc-400">
                Est. Yearly Yield
              </span>
              <span className="text-zinc-900 dark:text-zinc-100 font-medium tabular-nums">
                {estimatedYearlyYield.toFixed(4)} XLM
              </span>
            </div>
          </div>
        )}

        {error && (
          <p className="text-sm text-red-500">{error}</p>
        )}

        <Button
          type="submit"
          variant="primary"
          className="w-full"
          disabled={loading || amountNum <= 0}
        >
          {loading ? "Depositing..." : "Deposit"}
        </Button>
      </form>
    </Card>
  );
}

export { DepositForm };
