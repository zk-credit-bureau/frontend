"use client";

import { useStellarBalance } from "@/hooks/use-stellar-balance";
import { Skeleton } from "@/components/ui/skeleton";

interface BalanceDisplayProps {
  className?: string;
  compact?: boolean;
}

function BalanceDisplay({ className = "", compact = false }: BalanceDisplayProps) {
  const { balance, loading, error } = useStellarBalance();

  if (loading) {
    return <Skeleton className="h-5 w-20" />;
  }

  if (error || !balance) {
    return null;
  }

  const formatted = parseFloat(balance).toFixed(compact ? 2 : 7);

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <svg className="w-4 h-4 text-zinc-400" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 11h10M7 14h10M9 8l6 8M15 8l-6 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
      <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
        {formatted}
      </span>
      <span className="text-xs text-zinc-400 dark:text-zinc-500">XLM</span>
    </div>
  );
}

export { BalanceDisplay, type BalanceDisplayProps };
