"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface DashboardEmptyStateProps {
  onGetStarted?: () => void;
  className?: string;
}

function DashboardEmptyState({
  onGetStarted,
  className = "",
}: DashboardEmptyStateProps) {
  return (
    <Card className={`text-center py-16 px-6 ${className}`}>
      <div className="mx-auto mb-6 h-20 w-20 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center">
        <svg
          className="h-10 w-10 text-indigo-500"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
          />
        </svg>
      </div>

      <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
        Welcome to ZK Credit Bureau
      </h2>
      <p className="text-zinc-500 dark:text-zinc-400 max-w-md mx-auto mb-8">
        Get started by generating your first zero-knowledge credit proof.
        Your financial data stays private while you unlock undercollateralized
        DeFi borrowing based on your creditworthiness.
      </p>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button variant="primary" size="lg" onClick={onGetStarted}>
          Generate Credit Proof
        </Button>
        <Button variant="outline" size="lg">
          Learn How It Works
        </Button>
      </div>

      <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left max-w-2xl mx-auto">
        <div>
          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1">
            1. Connect Data
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Securely link financial data sources. Your raw data never leaves your device.
          </p>
        </div>
        <div>
          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1">
            2. Generate Proof
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            A ZK proof attests to your creditworthiness without revealing specifics.
          </p>
        </div>
        <div>
          <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 mb-1">
            3. Borrow More
          </div>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Higher credit tiers unlock better LTV ratios across lending pools.
          </p>
        </div>
      </div>
    </Card>
  );
}

export { DashboardEmptyState };
