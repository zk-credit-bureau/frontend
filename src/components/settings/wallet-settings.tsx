"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useWallet } from "@/hooks/use-wallet";
import { truncateAddress, formatCompactNumber } from "@/lib/format";

function WalletSettings() {
  const { address, connected, network, balance, disconnect, connect } =
    useWallet();

  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
          Connected Wallet
        </h3>

        {connected && address ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">
                  Address
                </div>
                <div className="flex items-center gap-2">
                  <code className="text-sm font-mono text-zinc-900 dark:text-zinc-100 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">
                    {truncateAddress(address)}
                  </code>
                  <button
                    onClick={() => navigator.clipboard.writeText(address)}
                    className="text-xs text-indigo-500 hover:text-indigo-600"
                  >
                    Copy
                  </button>
                </div>
              </div>
              <Badge variant="success">Connected</Badge>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">
                  Network
                </div>
                <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 capitalize">
                  {network ?? "Testnet"}
                </div>
              </div>
            </div>

            {balance && (
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-zinc-500 dark:text-zinc-400 mb-1">
                    Balance
                  </div>
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 tabular-nums">
                    {formatCompactNumber(Number(balance) / 1e7)} XLM
                  </div>
                </div>
              </div>
            )}

            <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
              <Button variant="danger" size="sm" onClick={disconnect}>
                Disconnect Wallet
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
              No wallet connected. Connect your Freighter wallet to use the
              platform.
            </p>
            <Button variant="primary" onClick={connect}>
              Connect Wallet
            </Button>
          </div>
        )}
      </Card>

      <Card className="p-6">
        <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-100 mb-2">
          Network Selection
        </h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4">
          Switch between Stellar networks. Your Freighter wallet controls the
          active network.
        </p>

        <div className="space-y-2">
          {["Testnet", "Futurenet", "Mainnet"].map((net) => {
            const isActive =
              (network ?? "testnet").toLowerCase() === net.toLowerCase();
            return (
              <div
                key={net}
                className={`flex items-center justify-between px-4 py-3 rounded-lg border ${
                  isActive
                    ? "border-indigo-500 bg-indigo-50/50 dark:bg-indigo-900/10"
                    : "border-zinc-200 dark:border-zinc-800"
                }`}
              >
                <div>
                  <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                    {net}
                  </span>
                  {net === "Mainnet" && (
                    <span className="text-xs text-zinc-500 ml-2">
                      (Real assets)
                    </span>
                  )}
                </div>
                {isActive && (
                  <Badge variant="success">Active</Badge>
                )}
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}

export { WalletSettings };
