"use client";

import { useState } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { PoolCard } from "@/components/lending/pool-card";
import { PositionCard } from "@/components/lending/position-card";
import { Tabs } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { usePools, useAllPositions } from "@/hooks/use-pool-data";

type TabKey = "pools" | "positions";

export default function LendingPage() {
  const [activeTab, setActiveTab] = useState<TabKey>("pools");
  const [page, setPage] = useState(1);
  const pools = usePools(page);
  const positions = useAllPositions();

  const activePositions = (positions.data ?? []).filter(
    (p) => BigInt(p.deposited) > 0n || BigInt(p.borrowed) > 0n,
  );

  return (
    <>
      <PageHeader
        title="Lending"
        description="Deposit, borrow, and manage your lending positions"
      />

      <Tabs
        tabs={[
          { key: "pools", label: `All Pools (${pools.data?.total ?? 0})` },
          { key: "positions", label: `My Positions (${activePositions.length})` },
        ]}
        activeKey={activeTab}
        onChange={(key) => setActiveTab(key as TabKey)}
        className="mb-6"
      />

      {activeTab === "pools" && (
        <div className="space-y-4">
          {pools.loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-56 rounded-xl" />
              ))}
            </div>
          ) : (pools.data?.data ?? []).length === 0 ? (
            <div className="text-center py-16 text-sm text-zinc-500 dark:text-zinc-400">
              No lending pools available yet.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {(pools.data?.data ?? []).map((pool) => (
                <PoolCard key={pool.id} pool={pool} />
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === "positions" && (
        <div className="space-y-4">
          {positions.loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-48 rounded-xl" />
              ))}
            </div>
          ) : activePositions.length === 0 ? (
            <div className="text-center py-16 text-sm text-zinc-500 dark:text-zinc-400">
              You have no active lending positions. Deposit into a pool to get started.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activePositions.map((position) => (
                <PositionCard key={position.poolId} position={position} />
              ))}
            </div>
          )}
        </div>
      )}
    </>
  );
}
