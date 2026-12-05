import type { Transaction } from "@/types";
import { Card, CardHeader, CardBody } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatRelativeTime, formatStellarAmount } from "@/lib/format";

interface RecentActivityProps {
  transactions: Transaction[];
  className?: string;
}

const typeIcons: Record<string, string> = {
  deposit: "M12 4v16m8-8H4",
  withdraw: "M12 20V4m8 8H4",
  borrow: "M17 8l4 4m0 0l-4 4m4-4H3",
  repay: "M7 16l-4-4m0 0l4-4m-4 4h18",
  attestation: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  dispute: "M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  proof_submission: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944",
};

const typeLabels: Record<string, string> = {
  deposit: "Deposit",
  withdraw: "Withdraw",
  borrow: "Borrow",
  repay: "Repay",
  attestation: "Attestation",
  dispute: "Dispute Filed",
  proof_submission: "Proof Submitted",
};

function RecentActivity({ transactions, className = "" }: RecentActivityProps) {
  return (
    <Card className={className}>
      <CardHeader title="Recent Activity" />
      <CardBody className="p-0">
        {transactions.length === 0 ? (
          <div className="px-6 py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
            No recent activity
          </div>
        ) : (
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center gap-3 px-6 py-3 hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors"
              >
                <div className="p-2 rounded-lg bg-zinc-100 dark:bg-zinc-800">
                  <svg
                    className="w-4 h-4 text-zinc-600 dark:text-zinc-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d={typeIcons[tx.type] ?? typeIcons.deposit}
                    />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {typeLabels[tx.type] ?? tx.type}
                  </p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">
                    {formatRelativeTime(tx.createdAt)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {formatStellarAmount(tx.amount)} {tx.asset}
                  </p>
                  <Badge
                    variant={
                      tx.status === "confirmed"
                        ? "success"
                        : tx.status === "failed"
                          ? "error"
                          : "default"
                    }
                    size="sm"
                  >
                    {tx.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  );
}

export { RecentActivity, type RecentActivityProps };
