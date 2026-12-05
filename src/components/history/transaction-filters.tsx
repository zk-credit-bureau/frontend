"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { TransactionFilters } from "@/hooks/use-transactions";

interface TransactionFiltersBarProps {
  filters: TransactionFilters;
  onFilterChange: (key: keyof TransactionFilters, value: string | undefined) => void;
  onClear: () => void;
}

const txTypes = [
  { value: "", label: "All Types" },
  { value: "deposit", label: "Deposit" },
  { value: "withdraw", label: "Withdraw" },
  { value: "borrow", label: "Borrow" },
  { value: "repay", label: "Repay" },
  { value: "attest", label: "Attestation" },
  { value: "liquidation", label: "Liquidation" },
  { value: "proof_submit", label: "Proof Submit" },
];

const statusOptions = [
  { value: "", label: "All Statuses" },
  { value: "confirmed", label: "Confirmed" },
  { value: "pending", label: "Pending" },
  { value: "failed", label: "Failed" },
];

function TransactionFiltersBar({
  filters,
  onFilterChange,
  onClear,
}: TransactionFiltersBarProps) {
  const hasFilters = Object.values(filters).some((v) => v);

  return (
    <div className="flex flex-wrap items-center gap-3 mb-4">
      <select
        value={filters.type ?? ""}
        onChange={(e) =>
          onFilterChange("type", e.target.value || undefined)
        }
        className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        {txTypes.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>

      <select
        value={filters.status ?? ""}
        onChange={(e) =>
          onFilterChange("status", e.target.value || undefined)
        }
        className="rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-3 py-2 text-sm text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      >
        {statusOptions.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>

      <Input
        type="date"
        value={filters.startDate ?? ""}
        onChange={(e) =>
          onFilterChange("startDate", e.target.value || undefined)
        }
        className="w-auto"
        placeholder="Start date"
      />

      <Input
        type="date"
        value={filters.endDate ?? ""}
        onChange={(e) =>
          onFilterChange("endDate", e.target.value || undefined)
        }
        className="w-auto"
        placeholder="End date"
      />

      <div className="flex-1 min-w-[200px]">
        <Input
          type="text"
          value={filters.search ?? ""}
          onChange={(e) =>
            onFilterChange("search", e.target.value || undefined)
          }
          placeholder="Search by TX hash or pool..."
        />
      </div>

      {hasFilters && (
        <Button variant="ghost" size="sm" onClick={onClear}>
          Clear
        </Button>
      )}
    </div>
  );
}

export { TransactionFiltersBar };
