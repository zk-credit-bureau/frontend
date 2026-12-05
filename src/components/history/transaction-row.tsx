import { Badge } from "@/components/ui/badge";
import { formatCompactNumber, truncateAddress } from "@/lib/format";
import type { Transaction } from "@/types";

interface TransactionRowProps {
  transaction: Transaction;
}

const txTypeConfig: Record<
  string,
  { icon: string; label: string; color: string }
> = {
  deposit: { icon: "↓", label: "Deposit", color: "text-emerald-500 bg-emerald-100 dark:bg-emerald-900/30" },
  withdraw: { icon: "↑", label: "Withdraw", color: "text-blue-500 bg-blue-100 dark:bg-blue-900/30" },
  borrow: { icon: "⤵", label: "Borrow", color: "text-amber-500 bg-amber-100 dark:bg-amber-900/30" },
  repay: { icon: "⤴", label: "Repay", color: "text-indigo-500 bg-indigo-100 dark:bg-indigo-900/30" },
  attest: { icon: "✓", label: "Attestation", color: "text-purple-500 bg-purple-100 dark:bg-purple-900/30" },
  liquidation: { icon: "⚡", label: "Liquidation", color: "text-red-500 bg-red-100 dark:bg-red-900/30" },
  proof_submit: { icon: "🔒", label: "Proof Submit", color: "text-cyan-500 bg-cyan-100 dark:bg-cyan-900/30" },
};

const statusVariant: Record<string, "success" | "warning" | "danger" | "default"> = {
  confirmed: "success",
  pending: "warning",
  failed: "danger",
};

function TransactionRow({ transaction: tx }: TransactionRowProps) {
  const config = txTypeConfig[tx.type] ?? {
    icon: "•",
    label: tx.type,
    color: "text-zinc-500 bg-zinc-100 dark:bg-zinc-800",
  };

  const amountNum = Number(tx.amount) / 1e7;
  const isInflow = tx.type === "deposit" || tx.type === "repay";

  return (
    <div className="flex items-center gap-3 py-3 px-4 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
      <div
        className={`h-9 w-9 rounded-full flex items-center justify-center text-sm font-medium shrink-0 ${config.color}`}
      >
        {config.icon}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {config.label}
          </span>
          <Badge variant={statusVariant[tx.status] ?? "default"} className="text-[10px]">
            {tx.status}
          </Badge>
        </div>
        <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
          {tx.txHash ? truncateAddress(tx.txHash) : "Pending"} &middot;{" "}
          {new Date(tx.timestamp).toLocaleString()}
        </div>
      </div>

      <div className="text-right shrink-0">
        <div
          className={`text-sm font-semibold tabular-nums ${
            isInflow ? "text-emerald-500" : "text-zinc-900 dark:text-zinc-100"
          }`}
        >
          {isInflow ? "+" : "-"}
          {formatCompactNumber(Math.abs(amountNum))} XLM
        </div>
        {tx.poolName && (
          <div className="text-xs text-zinc-500 dark:text-zinc-400">
            {tx.poolName}
          </div>
        )}
      </div>
    </div>
  );
}

export { TransactionRow };
