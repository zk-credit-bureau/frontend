"use client";

import { Modal } from "@/components/ui/modal";
import { Button } from "@/components/ui/button";
import { formatCompactNumber } from "@/lib/format";

type TxType = "deposit" | "withdraw" | "borrow" | "repay";

interface TransactionConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  txType: TxType;
  poolName: string;
  amount: string;
  loading?: boolean;
  details?: Array<{ label: string; value: string }>;
}

const txLabels: Record<TxType, { title: string; verb: string; color: string }> = {
  deposit: { title: "Confirm Deposit", verb: "Deposit", color: "text-emerald-500" },
  withdraw: { title: "Confirm Withdrawal", verb: "Withdraw", color: "text-blue-500" },
  borrow: { title: "Confirm Borrow", verb: "Borrow", color: "text-amber-500" },
  repay: { title: "Confirm Repayment", verb: "Repay", color: "text-indigo-500" },
};

function TransactionConfirmModal({
  open,
  onClose,
  onConfirm,
  txType,
  poolName,
  amount,
  loading = false,
  details = [],
}: TransactionConfirmModalProps) {
  const config = txLabels[txType];
  const amountNum = Number(amount) / 1e7;

  return (
    <Modal open={open} onClose={onClose} title={config.title}>
      <div className="space-y-5">
        <div className="text-center py-4">
          <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">
            {config.verb}
          </div>
          <div className={`text-3xl font-bold tabular-nums ${config.color}`}>
            {formatCompactNumber(amountNum)} XLM
          </div>
          <div className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">
            {txType === "deposit" || txType === "borrow" ? "to" : "from"}{" "}
            {poolName}
          </div>
        </div>

        {details.length > 0 && (
          <div className="rounded-lg bg-zinc-50 dark:bg-zinc-800/50 p-4 space-y-2">
            {details.map((detail) => (
              <div
                key={detail.label}
                className="flex justify-between text-sm"
              >
                <span className="text-zinc-500 dark:text-zinc-400">
                  {detail.label}
                </span>
                <span className="text-zinc-900 dark:text-zinc-100 font-medium">
                  {detail.value}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="rounded-lg border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/10 p-3">
          <p className="text-xs text-amber-700 dark:text-amber-400">
            This action will submit a Stellar transaction. You&apos;ll be asked to
            sign with your Freighter wallet. Network fees apply.
          </p>
        </div>

        <div className="flex gap-3">
          <Button
            variant="outline"
            className="flex-1"
            onClick={onClose}
            disabled={loading}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            className="flex-1"
            onClick={onConfirm}
            disabled={loading}
          >
            {loading ? "Signing..." : `${config.verb}`}
          </Button>
        </div>
      </div>
    </Modal>
  );
}

export { TransactionConfirmModal, type TxType };
