"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useDataSources } from "@/hooks/use-credit-data";

const availableSources = [
  {
    id: "stellar-horizon",
    name: "Stellar Horizon",
    type: "protocol",
    description: "On-chain transaction history from Stellar Horizon API",
    icon: "🌟",
  },
  {
    id: "soroban-contracts",
    name: "Soroban Contracts",
    type: "protocol",
    description: "Smart contract interaction history on Soroban",
    icon: "📜",
  },
  {
    id: "centralized-exchange",
    name: "Exchange History",
    type: "exchange",
    description: "Trading and balance history from connected exchanges",
    icon: "📊",
  },
  {
    id: "bank-feed",
    name: "Bank Account",
    type: "bank",
    description: "Traditional banking data via secure aggregation",
    icon: "🏦",
  },
];

function DataSourceSettings() {
  const sources = useDataSources();
  const connectedIds = new Set(
    (sources.data ?? []).filter((s) => s.active).map((s) => s.id),
  );

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
          Connected Sources
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
          Data sources contributing to your credit score. Your raw data
          never leaves your device — only ZK proofs are submitted on-chain.
        </p>

        {sources.loading ? (
          <p className="text-sm text-zinc-400">Loading sources...</p>
        ) : (sources.data ?? []).length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center py-6">
            No data sources connected yet.
          </p>
        ) : (
          <div className="divide-y divide-zinc-100 dark:divide-zinc-800">
            {(sources.data ?? []).map((source) => (
              <div
                key={source.id}
                className="flex items-center justify-between py-3"
              >
                <div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {source.name}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">
                    {source.type} &middot; Weight: {source.weight}%
                    {source.lastSync && (
                      <>
                        {" "}
                        &middot; Last sync:{" "}
                        {new Date(source.lastSync).toLocaleDateString()}
                      </>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={source.active ? "success" : "default"}
                  >
                    {source.active ? "Active" : "Inactive"}
                  </Badge>
                  <Button
                    variant="outline"
                    size="sm"
                  >
                    {source.active ? "Disconnect" : "Reconnect"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card className="p-6">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
          Available Sources
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
          Connect additional data sources to improve your credit score
          accuracy and potentially increase your credit tier.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {availableSources.map((source) => {
            const isConnected = connectedIds.has(source.id);
            return (
              <div
                key={source.id}
                className={`rounded-lg border p-4 ${
                  isConnected
                    ? "border-emerald-200 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-900/10"
                    : "border-zinc-200 dark:border-zinc-800"
                }`}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl">{source.icon}</span>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                        {source.name}
                      </span>
                      {isConnected && (
                        <Badge variant="success" className="text-[10px]">
                          Connected
                        </Badge>
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-3">
                      {source.description}
                    </p>
                    <Button
                      variant={isConnected ? "outline" : "primary"}
                      size="sm"
                    >
                      {isConnected ? "Manage" : "Connect"}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

export { DataSourceSettings };
