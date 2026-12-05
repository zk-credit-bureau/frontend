"use client";

import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TransactionRow } from "@/components/history/transaction-row";
import { TransactionFiltersBar } from "@/components/history/transaction-filters";
import {
  useTransactions,
  useTransactionFilters,
} from "@/hooks/use-transactions";

export default function HistoryPage() {
  const { filters, page, setPage, updateFilter, clearFilters } =
    useTransactionFilters();
  const transactions = useTransactions(page, 20, filters);

  return (
    <>
      <PageHeader
        title="Transaction History"
        description="All your on-chain and platform activity"
      />

      <TransactionFiltersBar
        filters={filters}
        onFilterChange={updateFilter}
        onClear={clearFilters}
      />

      <Card className="overflow-hidden">
        {transactions.loading ? (
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 py-3 px-4">
                <Skeleton className="h-9 w-9 rounded-full" />
                <div className="flex-1">
                  <Skeleton className="h-4 w-32 mb-1" />
                  <Skeleton className="h-3 w-48" />
                </div>
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        ) : (transactions.data?.data ?? []).length === 0 ? (
          <div className="text-center py-16">
            <p className="text-sm text-zinc-500 dark:text-zinc-400">
              No transactions found
              {Object.values(filters).some(Boolean) && " matching your filters"}
            </p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {(transactions.data?.data ?? []).map((tx) => (
              <TransactionRow key={tx.id} transaction={tx} />
            ))}
          </div>
        )}

        {(transactions.data?.totalPages ?? 0) > 1 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-zinc-100 dark:border-zinc-800">
            <span className="text-sm text-zinc-500 dark:text-zinc-400">
              Page {page} of {transactions.data?.totalPages}
              {" "}&middot;{" "}
              {transactions.data?.total} total
            </span>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                disabled={page <= 1}
                onClick={() => setPage(page - 1)}
              >
                Previous
              </Button>
              <Button
                variant="outline"
                size="sm"
                disabled={page >= (transactions.data?.totalPages ?? 1)}
                onClick={() => setPage(page + 1)}
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>
    </>
  );
}
